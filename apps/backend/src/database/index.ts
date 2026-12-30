import { rootCertificates } from 'node:tls'
import { Pool } from 'pg'
import { lookAfter } from '../hosting.ts'
import { settings } from '../settings.ts'
import { supabaseCertificate } from './supabase-certificate.ts'

// The database connection. Only modules may import it. Plain Postgres: Docker on your own computer, Supabase live.
export const pool = new Pool({
  connectionString: settings.databaseUrl,
  connectionTimeoutMillis: 5000,
  ssl: settings.databaseIsLocal ? false : { ca: [...rootCertificates, supabaseCertificate], rejectUnauthorized: true },
  max: settings.databaseIsLocal ? 10 : 5, // live, many copies of the backend share the database
  idleTimeoutMillis: 5000,
})
lookAfter(pool)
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
