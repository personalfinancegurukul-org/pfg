import data from './road.json' with { type: 'json' }

export type Module = { title: string; topics: string[] }
export type Level = { name: string; title: string; outcome: string; intro: string; modules: Module[] }

/** The whole road, from the roadmap: 6 levels, 48 modules, 397 topics. */
export const road: Level[] = data

/** Extra paths beside the main road. Shown on /road and on the course overview. */
export const sidePaths = ['Increase your earning ability', 'Students aged 18 and over', 'Couples and families', 'Self-employed people', 'Senior citizens']
