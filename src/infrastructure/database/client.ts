/**
 * Drizzle ORM client — Neon PostgreSQL (authoritative transactional DB).
 *
 * Uses the Neon HTTP driver (serverless, edge-compatible, no WebSocket needed).
 * Connections are created lazily so importing modules never fails without
 * env config — only calling a query does, with an explicit error.
 */

import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import type { NeonHttpDatabase } from 'drizzle-orm/neon-http';
import * as schema from './schema/index';

export type Database = NeonHttpDatabase<typeof schema>;

let dbInstance: Database | null = null;

export function getDb(): Database {
  if (dbInstance) return dbInstance;

  const databaseUrl = process.env['DATABASE_URL'];
  if (!databaseUrl) {
    throw new Error(
      'DATABASE_URL is not configured. Set it to your Neon PostgreSQL connection string. ' +
        'See .env.example. In CI, use the isolated test database.',
    );
  }

  dbInstance = drizzle(neon(databaseUrl), { schema });
  return dbInstance;
}

/** Escape hatch for tests: swap the live instance for a mock. */
export function setDbForTests(testDb: Database): void {
  dbInstance = testDb;
}

/** Escape hatch for tests: clear the cached instance. */
export function resetDbForTests(): void {
  dbInstance = null;
}
