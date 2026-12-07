/** Names of the 3D hero objects, one per page type. Shared by server and client code. */
export const SCENE_NAMES = [
  "orbit",
  "stairs",
  "tiles",
  "blueprint",
  "flow",
  "team",
  "code",
  "loop",
  "rise",
  "radar",
  "constellation",
  "versus",
  "shield",
  "gauge",
  "checklist",
  "scan",
  "cursor",
  "globe",
  "neural",
  "matrix",
  "focus",
  "sprout",
  "sheets",
  "layers",
] as const

export type SceneName = (typeof SCENE_NAMES)[number]

export function hashString(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

/** a stable default for a page that does not name one */
export function sceneFor(key: string): SceneName {
  return SCENE_NAMES[hashString(key) % SCENE_NAMES.length]
}
