import path from 'node:path';
import { resolveEnvPath } from './env';

describe('resolveEnvPath', () => {
  it('resolves the monorepo root .env file regardless of working directory', () => {
    const resolved = resolveEnvPath();
    const expectedRootEnv = path.resolve(__dirname, '../../../../.env');

    expect(resolved).toBe(expectedRootEnv);
  });
});
