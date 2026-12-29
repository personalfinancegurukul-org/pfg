// Shows who came, in Indian time: npm run visits
import { database, pool } from '../../database/index.ts'

const time = `started_at at time zone 'Asia/Kolkata'`
const show = async (title: string, sql: string) => {
  const { rows } = await database.query(sql)
  console.log(`\n${title}`)
  rows.length ? console.table(rows) : console.log('None yet')
}
try {
  await show('Visits a day', `select to_char(${time}, 'DD Mon YYYY') as day, count(*)::int as visits from pfg_tracking.visits
    where started_at > now() - interval '30 days' group by 1, date(${time}) order by date(${time}) desc`)
  await show('Where they came from, last 30 days', `select coalesce(source, came_from, 'typed, or from an app') as came_from, count(*)::int as visits
    from pfg_tracking.visits where started_at > now() - interval '30 days' group by 1 order by 2 desc limit 15`)
  await show('The last 20 visits', `select to_char(${time}, 'DD Mon, HH12:MI am') as time, coalesce(concat_ws(', ', region, country), '') as place,
    page, coalesce(source, came_from, '') as came_from, coalesce(campaign, '') as campaign, concat_ws(', ', device_type, os, browser) as device
    from pfg_tracking.visits order by started_at desc limit 20`)
} catch (error) {
  console.error('Can’t read the visits. Is the database on? Try: npm run db.', error instanceof Error ? error.message : error)
  process.exitCode = 1
} finally {
  await pool.end()
}
