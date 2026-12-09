import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';

export function resolveEnvPath(): string | undefined {
  const candidates = [
    path.resolve(__dirname, '../../../../.env'),
    path.resolve(process.cwd(), '.env'),
    path.resolve(process.cwd(), '../../.env'),
  ];

  return candidates.find((candidate) => fs.existsSync(candidate));
}

const envPath = resolveEnvPath();
if (envPath) {
  dotenv.config({ path: envPath });
} else {
  dotenv.config();
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 4000),
  appName: process.env.APP_NAME ?? 'StockFlow',
};
