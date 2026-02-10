import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

import * as relations from '../../drizzle/relations';
import * as schema from '../../drizzle/schema';

const connectionString = process.env.DATABASE_URL || process.env.DRIZZLE_DATABASE_URL || '';

if (!connectionString) {
  throw new Error('DATABASE_URL is not set. Configure it in .env or environment variables.');
}

const useSSL =
  process.env.DATABASE_SSL === 'true' ||
  process.env.PGSSLMODE === 'require' ||
  /[?&]sslmode=require/.test(connectionString);

const max = Number(process.env.DB_POOL_MAX || 10);
const idleTimeoutMillis = Number(process.env.DB_IDLE_TIMEOUT_MS || 30000);
const connectionTimeoutMillis = Number(process.env.DB_CONNECT_TIMEOUT_MS || 5000);
const statementTimeout = Number(process.env.DB_STATEMENT_TIMEOUT_MS || 0);

const pool = new Pool({
  connectionString,
  max,
  idleTimeoutMillis,
  connectionTimeoutMillis,
  ssl: useSSL ? { rejectUnauthorized: false } : undefined,
  ...(statementTimeout > 0 ? { statement_timeout: statementTimeout } : {}),
});

export const db = drizzle(pool, { schema: { ...schema, ...relations } });