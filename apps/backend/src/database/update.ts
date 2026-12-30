// Adds the tables a database doesn't have yet. On your own computer: npm run db. On the test site: npm run db:stage. On the live one: npm run db:live. The last two ask first.
import { createInterface } from 'node:readline/promises'
import { settings } from '../settings.ts'
import { database, pool } from './index.ts'
import { newFiles, runNewFiles } from './table-files.ts'

const site = process.argv.includes('--live') ? 'live' : process.argv.includes('--stage') ? 'stage' : undefined

try {
  if (site && settings.databaseIsLocal) throw new Error(`DATABASE_URL in .env.${site} is your own computer`)
  if (!site && !settings.databaseIsLocal) throw new Error('DATABASE_URL is not on your own computer. Use npm run db:stage or npm run db:live')
  if (site) {
    const files = await newFiles(database)
    console.log(`${site === 'live' ? 'LIVE database, with real people' : 'Stage database, for testing'}: ${new URL(settings.databaseUrl).hostname}\n${files.length ? `These files will run:\n${files.map((f) => `  ${f.file}`).join('\n')}` : 'Nothing new to run'}`)
    if (files.length) {
      const ask = createInterface({ input: process.stdin, output: process.stdout })
      const answer = await ask.question(`Type "${site}" to go on: `)
      ask.close()
      if (answer.trim() !== site) throw new Error('Stopped. Nothing was changed')
    }
  }
  for (const file of await database.transaction((db) => runNewFiles(db))) console.log(`Added ${file}`)
  console.log('Database is up to date')
} catch (error) {
  console.error('Database not updated:', error instanceof Error ? error.message : error)
  process.exitCode = 1
} finally {
  await pool.end()
}
