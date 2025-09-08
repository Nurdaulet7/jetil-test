export const SUPPORTED = ["kk", "ru", "en"] as const
export type Lang = (typeof SUPPORTED)[number]
