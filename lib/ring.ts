/** The next `n` entries after `slug`, wrapping round, so every entry in a list is linked from `n` others. */
export function nextInRing<T extends { slug: string }>(list: T[], slug: string, n = 3): T[] {
  const at = list.findIndex((x) => x.slug === slug)
  return Array.from({ length: Math.min(n, list.length - 1) }, (_, i) => list[(at + 1 + i) % list.length])
}
