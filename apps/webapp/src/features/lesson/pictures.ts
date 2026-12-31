const files = import.meta.glob<string>('./art/{icons,scenes}/*.svg', { eager: true, query: '?url', import: 'default' })
/** The drawings a story names in its JSON. */
const moods = import.meta.glob<string>('./art/moods/*.svg', { eager: true, query: '?url', import: 'default' })
/** A friend's face for a moment: curious, happy, shocked or worried. The same drawings as in the videos. */
export const mood = (friend: string, name: string) => moods[`./art/moods/${friend}-${name}.svg`]
const covers = import.meta.glob<string>('./art/covers/*.jpg', { eager: true, query: '?url', import: 'default' })
/** Our own cover for a video: YouTube's would come from YouTube before anyone taps play. */
export const cover = (name: string | null) => (name ? covers[`./art/covers/${name}.jpg`] : undefined)
export const icon = (name: string) => files[`./art/icons/${name}.svg`]
export const scene = (name: string) => files[`./art/scenes/${name}.svg`]
