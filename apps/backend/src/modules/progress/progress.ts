type Query = { query(sql: string, values?: unknown[]): Promise<{ rows: any[] }> }
export type Item = { lessonId: string; itemId: string; score: number | null; answers: number[] | null } // score: the best try. answers: what they picked in the latest one
export type Progress = ReturnType<typeof createProgress>

/** Give it only IDs that exist: the lessons are files, so the database can't check. */
export const createProgress = (db: Query) => ({
  /** Remembers one finished item. Doing it again keeps the best score and the latest answers. */
  async save(userId: string, { lessonId, itemId, score, answers }: Item) {
    await db.query(
      `insert into pfg_progress.item_progress as p (user_id, lesson_id, item_id, score, answers) values ($1, $2, $3, $4, $5)
       on conflict (user_id, lesson_id, item_id) do update set score = greatest(p.score, excluded.score), answers = excluded.answers, updated_at = now()`,
      [userId, lessonId, itemId, score, answers],
    )
  },

  /** Everything one person finished, the latest first. */
  async of(userId: string): Promise<Item[]> {
    const { rows } = await db.query('select lesson_id, item_id, score, answers from pfg_progress.item_progress where user_id = $1 order by updated_at desc', [userId])
    return rows.map((r) => ({ lessonId: r.lesson_id, itemId: r.item_id, score: r.score, answers: r.answers }))
  },

  /** On how many days they learned, in India's time. A day may be missed if they only repeated old questions and did so again later. */
  async days(userId: string): Promise<number> {
    const { rows } = await db.query(
      `select count(distinct (t.at at time zone 'Asia/Kolkata')::date)::int as days
       from pfg_progress.item_progress p cross join lateral (values (p.done_at), (p.updated_at)) t (at) where p.user_id = $1`,
      [userId],
    )
    return rows[0].days
  },
})
