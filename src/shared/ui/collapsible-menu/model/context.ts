import { createContext, useContext } from "react"
import type { CMMode } from "./types"

export type CMContext = {
  mode: CMMode
  openIds: string[]
  setOpen: (id: string, next: boolean) => void
  isInsideNav: boolean
}

export const CollapsibleMenuCtx = createContext<CMContext | null>(null)

export function useCM() {
  const ctx = useContext(CollapsibleMenuCtx)
  if (!ctx) throw new Error("CollapsibleMenu components must be used within <CollapsibleMenu.Root>")
  return ctx
}
