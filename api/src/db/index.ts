import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { getEnv } from '../env.js';
import * as schema from './schema.js';

let _db: ReturnType<typeof drizzle> | null = null;

export function getDB() {
  if (!_db) {
    const client = postgres(getEnv().DATABASE_URL);
    _db = drizzle(client, { schema });
  }
  return _db;
}

export const db = new Proxy({} as ReturnType<typeof drizzle>, {
  get(_, prop) {
    return (getDB() as any)[prop];
  },
});

export type DB = ReturnType<typeof drizzle>;
