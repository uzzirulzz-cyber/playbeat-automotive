import type { Config } from 'drizzle-kit';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

// Use Node's built-in env-file loader so this config does not depend on
// dotenv being installed as an application dependency. Vercel supplies
// environment variables directly; local development can still use .env.local.
const localEnvPath = resolve(process.cwd(), '.env.local');
if (existsSync(localEnvPath)) {
  process.loadEnvFile(localEnvPath);
}

export default {
  schema: './src/infrastructure/database/schema/*',
  out: './drizzle/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env['DATABASE_URL'] || 'postgresql://postgres:postgres@localhost:5432/automotive_marketplace?sslmode=disable',
  },
  verbose: true,
  strict: true,
} satisfies Config;
