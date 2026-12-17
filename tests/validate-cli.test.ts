import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const validate = (file: string) =>
  spawnSync(process.execPath, ['scripts/validate.ts', '--file', file], {
    encoding: 'utf8',
    env: { ...process.env, GITHUB_STEP_SUMMARY: '' }
  });

describe('validate --file', () => {
  it.each(['data/providers/mulvad.yml', 'data/criteria.yml', ''])(
    'fails if "%s" was not loaded as a provider',
    (file) => {
      const result = validate(file);
      expect(result.status).toBe(1);
      expect(result.stderr).toContain("isn't a provider file");
      expect(result.stdout).not.toContain('looks good');
    }
  );

  it.each(['data/providers/../providers/mullvad.yml', resolve('data/providers/mullvad.yml')])(
    'accepts a loaded provider at "%s"',
    (file) => {
      const result = validate(file);
      expect(result.status).toBe(0);
      expect(result.stdout).toContain('looks good');
    }
  );
});
