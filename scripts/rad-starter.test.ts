// @vitest-environment node

import { spawnSync } from 'node:child_process';
import { fileURLToPath, URL } from 'node:url';
import { describe, expect, it } from 'vitest';

const starter = fileURLToPath(new URL('../apps/rad-starter/build.mjs', import.meta.url));
const run = (...args: string[]) => spawnSync(process.execPath, [starter, ...args], { encoding: 'utf8' });

describe('RAD starter build selector', () => {
  it('lists all six combinations without requiring native tools', () => {
    const result = run('--list');
    expect(result.status).toBe(0);
    expect(result.stdout.trim().split('\n')).toEqual([
      'uif ios',
      'uif android',
      'capacitor ios',
      'capacitor android',
      'react-native ios',
      'react-native android',
    ]);
  });

  it('rejects a missing platform or unknown target before invoking a host build', () => {
    const missing = run('--target', 'uif');
    expect(missing.status).toBe(1);
    expect(missing.stderr).toContain('Choose a --platform');

    const unknown = run('--target', 'constructor', '--platform', 'android');
    expect(unknown.status).toBe(1);
    expect(unknown.stderr).toContain('Choose a --target');
  });
});
