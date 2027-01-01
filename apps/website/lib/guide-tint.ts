import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/** The soft colour behind a guide's picture, so its card can have the same. guide_icons.py draws that shape first. Only for the server, while the page is built. */
export const tintOf = (slug: string) =>
  readFileSync(join(process.cwd(), 'public/art/guide', `${slug}.svg`), 'utf8').match(/fill="(#[0-9A-Fa-f]{6})"/)?.[1] ?? '#E7FAF1'
