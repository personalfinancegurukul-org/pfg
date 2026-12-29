/** The letters shown for a person: the first of their first name and of their last. */
export function initialsOf(name: string) {
  const names = name.trim().split(/\s+/)
  return [names[0], ...names.slice(1).slice(-1)].map((n) => [...n][0]?.toUpperCase()).join('')
}
