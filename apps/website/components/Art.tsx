import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// Drawings with words in them (art/) go inside the page, so the words use the page's font.
// All other drawings are plain image files in public/art/.
export function Art({ name }: { name: 'hero' | 'house' | 'map' | 'experiment' | 'place-1' }) {
  const svg = readFileSync(join(process.cwd(), 'art', `${name}.svg`), 'utf8')
  return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: svg }} />
}
