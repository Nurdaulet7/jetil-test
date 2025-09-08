import type { ComponentType, SVGProps } from "react"
import type { Lang } from "./types"

import KazFlag from "@shared/assets/icons/kazakhstan-flag.svg?react"
import RusFlag from "@shared/assets/icons/russia-flag.svg?react"
import GBFlag from "@shared/assets/icons/united-kingdom-flag.svg?react"

export type FlagCmp = ComponentType<SVGProps<SVGSVGElement>>

export const LANG_META: Record<Lang, { name: string; label: string; Flag: FlagCmp }> = {
  kk: { name: "Қазақ", label: "Kazakh", Flag: KazFlag },
  ru: { name: "Русский", label: "Russian", Flag: RusFlag },
  en: { name: "English", label: "English", Flag: GBFlag },
}
