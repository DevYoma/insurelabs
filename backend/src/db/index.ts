import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { sql } from 'drizzle-orm';
import { env } from '../config/env';
import * as schema from './schema';

function createDb() {
  if (!env.databaseUrl) {
    return null;
  }

  const client = neon(env.databaseUrl);
  return drizzle(client, { schema });
}

export const db = createDb();

export async function checkDatabaseConnection(): Promise<{
  connected: boolean;
  message: string;
}> {
  if (!db) {
    return {
      connected: false,
      message: 'DATABASE_URL is not configured in backend/.env.',
    };
  }

  try {
    await db.execute(sql`SELECT 1`);
    return {
      connected: true,
      message: 'Connected to Neon PostgreSQL.',
    };
  } catch (error) {
    console.error('[Database Connection Error]', error);
    return {
      connected: false,
      message: 'Failed to connect to Neon PostgreSQL.',
    };
  }
}
