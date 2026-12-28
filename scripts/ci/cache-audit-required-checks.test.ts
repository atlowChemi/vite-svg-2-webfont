import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { expect, it } from 'vitest';
import { parse } from 'yaml';

it('requires successful audit jobs and permits skips only for an explicit empty worker plan', () => {
    const workflow = parse(readFileSync(new URL('../../.github/workflows/cache-audit.yaml', import.meta.url), 'utf8'));
    const gate = workflow.jobs['required-checks'];
    expect(gate.if).toBe('always()');
    expect(gate.needs.toSorted()).toEqual(
        Object.keys(workflow.jobs)
            .filter(name => name !== 'required-checks')
            .toSorted(),
    );
    for (const [selection, build, pipelines, work, passes] of [
        ['success', 'success', 'success', '{"workers":[{"id":1}]}', true],
        ['success', 'success', 'skipped', '{"workers":[]}', true],
        ['success', 'failure', 'skipped', '{"workers":[]}', false],
        ['failure', 'success', 'skipped', '{"workers":[]}', false],
        ['success', 'success', 'skipped', '{"workers":[{"id":1}]}', false],
        ['success', 'success', 'failure', '{"workers":[{"id":1}]}', false],
        ['success', 'success', 'cancelled', '{"workers":[]}', false],
        ['success', 'cancelled', 'skipped', '{"workers":[]}', false],
        ['success', 'skipped', 'skipped', '{"workers":[]}', false],
        ['success', 'success', 'success', '{}', false],
        ['success', 'success', 'success', 'invalid', false],
    ] as const) {
        const result = spawnSync('bash', ['-e', '-c', gate.steps[0].run], {
            env: {
                ...process.env,
                NEEDS_JSON: JSON.stringify({
                    'select-work': { result: selection, outputs: { work } },
                    'build-audits': { result: build },
                    pipelines: { result: pipelines },
                }),
            },
            encoding: 'utf8',
        });
        expect(result.status === 0, `${selection}/${build}/${pipelines}/${work}: ${result.stderr}`).toBe(passes);
    }
});
