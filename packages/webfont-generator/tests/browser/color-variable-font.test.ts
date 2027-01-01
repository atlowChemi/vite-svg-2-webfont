/// <reference types="vite/client" />
import { expect, it } from 'vitest';

const webkit = /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent);
const platform = import.meta.env.VITE_COLOR_PROOF_PLATFORM;
// WebKit on macOS supports only the font's COLR v0 records, which can't store
// opacity for the text color: that layer is opaque there. Linux WebKit must pass
// the COLR v1 assertions; its UA also claims macOS.
// VITE_COLOR_PROOF_STRICT=1 is an optional future-support diagnostic, not the
// release gate. COLR v1 remains mandatory in Chromium and Firefox.
const usesColrV0 = webkit && platform === 'darwin' && import.meta.env.VITE_COLOR_PROOF_STRICT !== '1';

// These fonts use the production SVG-to-COLR pipeline via the Rust color_proof task.
for (const format of ['ttf', 'woff', 'woff2']) {
    it(`${usesColrV0 ? 'COLR v0' : 'COLR v1'} follows rvrn and conditioned liga in ${format}`, async () => {
        console.info(`COLR proof host: ${platform}; browser: ${navigator.userAgent}`);
        const response = await fetch(`/color-rvrn.${format}`);
        expect(response.ok).toBe(true);
        const bytes = await response.arrayBuffer();
        // WebKit's canvas keeps drawing a color font's text-color layers in the first
        // fill color it used, unlike page elements. Give each text color its own face.
        const foregrounds = ['#00ff00', '#ff00ff'].map((color, index) => ({ color, family: `ColorProof-${format}-${index}` }));
        const faces = foregrounds.map(({ family }) => new FontFace(family, bytes, { weight: '300 700' }));
        for (const face of faces) document.fonts.add(face);
        await Promise.all(faces.map(face => face.load()));
        try {
            for (const weight of [100, 300, 400, 499, 500, 501, 600, 700, 900]) {
                const bold = weight >= 500;
                for (const { color: foreground, family } of foregrounds) {
                    const direct = render('\ue001', weight, foreground, family);
                    const ligature = render('ab', weight, foreground, family);
                    expect(ligature).toEqual(direct);
                    expect(direct.width).toBeCloseTo(100, 1);
                    const fixed = bold ? [0, 0, 255] : [255, 0, 0];
                    const host = foreground === '#00ff00' ? [0, 255, 0] : [255, 0, 255];
                    const opaque = pixels(direct.data, 254, 255);
                    const translucent = pixels(direct.data, 62, 65);
                    expect(opaque.length).toBeGreaterThan(1000);
                    // The text-color layer is a quarter opaque in COLR v1 and fully opaque in v0.
                    const isFixed = (pixel: { rgb: number[] }) => pixel.rgb.join() === fixed.join();
                    const fixedLayer = usesColrV0 ? opaque.filter(isFixed) : opaque;
                    const foregroundLayer = usesColrV0 ? opaque.filter(pixel => !isFixed(pixel)) : translucent;
                    expect(translucent.length < 10).toBe(usesColrV0);
                    expect(fixedLayer.length).toBeGreaterThan(1000);
                    expect(foregroundLayer.length).toBeGreaterThan(1000);
                    for (const pixel of fixedLayer) expect(pixel.rgb).toEqual(fixed);
                    for (const pixel of foregroundLayer) expect(pixel.rgb).toEqual(host);
                    expect(centroid(fixedLayer)).toBeCloseTo(bold ? 79.5 : 19.5, 0);
                    expect(centroid(foregroundLayer)).toBeCloseTo(bold ? 19.5 : 69.5, 0);
                }
            }
        } finally {
            for (const face of faces) document.fonts.delete(face);
        }
    });
}

function render(text: string, weight: number, foreground: string, family: string) {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('2D canvas is unavailable');
    context.font = `${weight} 100px "${family}"`;
    context.textBaseline = 'top';
    context.fillStyle = foreground;
    const width = context.measureText(text).width;
    context.fillText(text, 0, 0);
    return { width, data: Array.from(context.getImageData(0, 0, 128, 128).data) };
}

function centroid(layer: ReturnType<typeof pixels>) {
    return layer.reduce((sum, pixel) => sum + pixel.x, 0) / layer.length;
}

function pixels(data: number[], minAlpha: number, maxAlpha: number) {
    const result = [];
    for (let index = 0; index < data.length; index += 4) {
        if (data[index + 3] >= minAlpha && data[index + 3] <= maxAlpha) {
            result.push({ rgb: data.slice(index, index + 3), x: (index / 4) % 128 });
        }
    }
    return result;
}
