import { createContext, useContext } from "react"

export type MobileNavCtx = {
  isOpen: boolean
  open: () => void
  close: () => void
  toggle: () => void
}

export const MobileNavContext = createContext<MobileNavCtx | null>(null)

export function useMobileNav() {
  const ctx = useContext(MobileNavContext)
  if (!ctx) {
    throw new Error("useMobileNav must be used within <MobileNavProvider>")
  }
  return ctx
}
