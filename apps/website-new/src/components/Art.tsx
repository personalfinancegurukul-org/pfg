import experiment from '@/art/experiment.svg?raw'
import hero from '@/art/hero.svg?raw'
import house from '@/art/house.svg?raw'
import map from '@/art/map.svg?raw'
import place1 from '@/art/place-1.svg?raw'
import road2 from '@/art/road-2.svg?raw'
import road3 from '@/art/road-3.svg?raw'
import roadScene from '@/art/road-scene.svg?raw'

const ART = { experiment, hero, house, map, 'place-1': place1, 'road-2': road2, 'road-3': road3, 'road-scene': roadScene }

// Drawings with words in them go inside the page, so the words use the page's font.
// All other drawings are plain image files in public/art/.
export function Art({ name }: { name: keyof typeof ART }) {
  return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: ART[name] }} />
}
