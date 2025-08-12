import { Pool, QueryResult } from 'pg';

// Create a connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
  connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
});

// Error handling for the pool
pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

/**
 * Execute a database query
 * @param text SQL query string
 * @param params Query parameters
 * @returns Query result rows
 */
export async function query<T = any>(
  text: string,
  params?: any[]
): Promise<T[]> {
  const client = await pool.connect();
  try {
    const result = await client.query(text, params);
    return result.rows;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  } finally {
    client.release();
  }
}

/**
 * Execute a database query and return the first row
 * @param text SQL query string
 * @param params Query parameters
 * @returns First row or null
 */
export async function queryOne<T = any>(
  text: string,
  params?: any[]
): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows[0] || null;
}

/**
 * Execute a transaction with multiple queries
 * @param queries Array of query objects with text and params
 * @returns Array of query results
 */
export async function transaction(
  queries: Array<{ text: string; params?: any[] }>
): Promise<any[]> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const results = [];
    
    for (const q of queries) {
      const result = await client.query(q.text, q.params);
      results.push(result.rows);
    }
    
    await client.query('COMMIT');
    return results;
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Transaction error:', error);
    throw error;
  } finally {
    client.release();
  }
}

/**
 * Get the database connection pool
 * Use this for advanced operations
 */
export function getPool() {
  return pool;
}

/**
 * Close all database connections
 * Call this when shutting down the application
 */
export async function closePool() {
  await pool.end();
}

// Helper function to escape SQL identifiers
export function escapeIdentifier(str: string): string {
  return `"${str.replace(/"/g, '""')}"`;
}

// Helper function to build WHERE clause from object
export function buildWhereClause(conditions: Record<string, any>): {
  text: string;
  values: any[];
} {
  const keys = Object.keys(conditions);
  if (keys.length === 0) {
    return { text: '', values: [] };
  }

  const clauses = keys.map((key, index) => `${escapeIdentifier(key)} = $${index + 1}`);
  const values = keys.map(key => conditions[key]);

  return {
    text: `WHERE ${clauses.join(' AND ')}`,
    values
  };
}

export default {
  query,
  queryOne,
  transaction,
  getPool,
  closePool,
  escapeIdentifier,
  buildWhereClause
};