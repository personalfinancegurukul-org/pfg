import { Pool } from 'pg'
import { settings } from '../settings.ts'

// The database connection. Only modules may import it. Plain Postgres: Docker now, AWS later.
export const pool = new Pool({ connectionString: settings.databaseUrl, connectionTimeoutMillis: 5000 })
pool.on('error', (error) => console.error('Database connection lost:', error.message)) // it reconnects by itself

type Query = { query(sql: string, values?: unknown[]): Promise<{ rows: any[] }> }

export const database = {
  query: (sql: string, values?: unknown[]): Promise<{ rows: any[] }> => pool.query(sql, values),

  /** Everything inside is saved together, or not at all. */
  async transaction<T>(work: (db: Query) => Promise<T>): Promise<T> {
    const client = await pool.connect()
    let broken = false
    try {
      await client.query('begin')
      const result = await work({ query: (sql, values) => client.query(sql, values) })
      await client.query('commit')
      return result
    } catch (error) {
      await client.query('rollback').catch(() => (broken = true))
      throw error
    } finally {
      client.release(broken)
    }
  },
}
