export function getInitials(first: string | undefined, last?: string, fallback = "U"): string {
  const parts = (first ?? "").trim().split(/\s+/)
  const a = parts[0]?.[0] ?? ""
  const b = (last ?? parts[1] ?? "").trim()?.[0] ?? ""
  const s = (a + b).toUpperCase()
  return s || fallback
}
