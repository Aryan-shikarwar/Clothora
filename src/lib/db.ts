// src/lib/db.ts
import { Pool } from 'pg';

let pool: Pool | undefined;

/**
 * Initialize PostgreSQL lazily so Next.js can compile/prerender routes without
 * requiring production database secrets at build time. A real query still fails
 * closed if DATABASE_URL is missing.
 */
function getPool(): Pool {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set in environment variables');
  }

  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      // Let the connection string/provider define TLS verification. Do not
      // globally disable certificate validation.
    });

    pool.on('connect', () => {
      console.log('Connected to PostgreSQL database');
    });

    pool.on('error', (error) => {
      console.error('Unexpected error on idle PostgreSQL client', error);
    });
  }

  return pool;
}

export const query = async (text: string, params?: unknown[]) => {
  const start = Date.now();
  try {
    const result = await getPool().query(text, params);
    console.log('executed query', {
      durationMs: Date.now() - start,
      rowCount: result.rowCount,
    });
    return result;
  } catch (error) {
    console.error('Error executing PostgreSQL query', error);
    throw error;
  }
};

// Preserve compatibility for any legacy caller using the default Pool export.
const lazyPool = new Proxy({} as Pool, {
  get(_target, property) {
    const instance = getPool();
    const value = Reflect.get(instance, property, instance);
    return typeof value === 'function' ? value.bind(instance) : value;
  },
});

export default lazyPool;
