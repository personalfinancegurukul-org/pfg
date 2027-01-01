// Shows the newest visits with their IP, on your own computer only: npm run visitors
import { pool } from '../../database/index.ts'
import { live, settings } from '../../settings.ts'
import { visitors } from './index.ts'

try {
  if (live || !settings.databaseIsLocal || !visitors) throw new Error('This works only on your own computer')
  const list = await visitors.newestVisits(20)
  if (!list.length) console.log('No visits yet. Open http://localhost:3000 and say yes')
  for (const { events, ...visit } of list) {
    console.log()
    console.table([visit])
    console.table(events)
  }
} catch (error) {
  console.error('Can’t show the visitors. Is the database on? Try: npm run db.', error instanceof Error ? error.message : error)
  process.exitCode = 1
} finally {
  await pool.end()
}
