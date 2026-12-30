import type { Group } from '../group-names.ts'
import type { Demo } from '../demo.ts'
import { bank } from './bank.ts'
import { family } from './family.ts'
import { loans } from './loans.ts'
import { retire } from './retire.ts'
import { safe } from './safe.ts'

/** A paragraph, a list, or numbered steps. **Two stars** make words bold. */
export type Block = string | string[] | { steps: string[] }
export type Article = {
  group: Group
  title: string
  end: string // the part of the title in mint
  art: string
  about: string // what Google shows; its first sentence is on the tile
  answer: string
  demo: Demo
  parts: [heading: string, ...Block[]][]
  says?: [friend: string, line: string]
  mistakes: [string, string][]
  asks: [string, string][]
  sources: [name: string, link: string, date: string][]
  next: string[]
}
export const ARTICLES: Record<string, Article> = { ...bank, ...safe, ...family, ...loans, ...retire }
