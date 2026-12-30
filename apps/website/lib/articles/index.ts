import type { Group } from '../group-names.ts'
import type { Demo } from '../demo.ts'
import { bank } from './bank.ts'
import { bank2 } from './bank2.ts'
import { family } from './family.ts'
import { family2 } from './family2.ts'
import { habits } from './habits.ts'
import { home } from './home.ts'
import { insurance } from './insurance.ts'
import { invest } from './invest.ts'
import { loans } from './loans.ts'
import { loans2 } from './loans2.ts'
import { retire } from './retire.ts'
import { retire2 } from './retire2.ts'
import { safe } from './safe.ts'
import { safe2 } from './safe2.ts'
import { schemes } from './schemes.ts'
import { tax } from './tax.ts'

/** A paragraph, a list, or numbered steps. **Two stars** make words bold. */
export type Block = string | string[] | { steps: string[] }
export type Article = {
  group: Group
  title: string
  end: string // the part of the title in mint
  art: string
  covers: string // the numbers of the 150 topics it answers
  about: string // what Google shows; its first sentence is on the tile
  answer: string
  demo: Demo
  parts: [heading: string, ...Block[]][]
  says?: [friend: string, line: string]
  mistakes: [string, string][]
  asks: [string, string][]
  sources: [name: string, link: string, date: string][] // empty if it states no rules
  next: string[]
}
export const ARTICLES: Record<string, Article> = { ...habits, ...bank, ...bank2, ...safe, ...safe2, ...family, ...family2, ...insurance, ...loans, ...loans2, ...retire, ...retire2, ...invest, ...tax, ...home, ...schemes }
