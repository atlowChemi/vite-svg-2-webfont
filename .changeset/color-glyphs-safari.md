---
'@atlowchemi/webfont-generator': minor
'@atlowchemi/webfont-browser-generator': minor
---

Color glyphs now render in color in Safari. Color fonts carry COLR v0 records alongside COLR v1, so Safari shows fixed colors and `font-palette` themes instead of the single-color fallback. In Safari, translucent layers that use the text color or a named color slot are drawn fully opaque.
