const files = import.meta.glob<string>('./art/{icons,scenes}/*.svg', { eager: true, query: '?url', import: 'default' })
/** The drawings a story names in its JSON. */
export const icon = (name: string) => files[`./art/icons/${name}.svg`]
export const scene = (name: string) => files[`./art/scenes/${name}.svg`]
