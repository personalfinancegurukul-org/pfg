/**
 * Points are for learning, never for money (the user, 31 December 2026): 10 for each question fully right in the best try, and 10 for finishing the lesson.
 * They are worked out from the saved answers, never saved, so trying again can only add. Badges can use the same sum later.
 */
export const EACH = 10
export const pointsOf = (right: number, done: boolean) => right * EACH + (done ? EACH : 0)
