import data from './road.json' with { type: 'json' }

export type Module = { title: string; topics: string[] }
export type Level = { name: string; title: string; outcome: string; intro: string; modules: Module[] }

/** The whole road, from the roadmap: 6 levels, 48 modules, 397 topics. */
export const road: Level[] = data
