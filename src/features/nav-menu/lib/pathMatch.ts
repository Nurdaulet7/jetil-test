export type MatchMode = "exact" | "prefix"

export function isPathActive(currentPath: string, to?: string, match: MatchMode = "prefix") {
  if (!to) return false
  if (match === "exact") return currentPath === to

  // prefix
  const base = to.endsWith("/") ? to.slice(0, -1) : to
  if (base === "") return currentPath === "/"
  return currentPath === base || currentPath.startsWith(base + "/")
}
