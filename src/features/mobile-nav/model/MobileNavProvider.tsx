import { useCallback, useMemo, useState } from "react"
import { MobileNavContext, type MobileNavCtx } from "./context"

export default function MobileNavProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false)

  const open = useCallback(() => setOpen(true), [])
  const close = useCallback(() => setOpen(false), [])
  const toggle = useCallback(() => setOpen((s) => !s), [])

  const value = useMemo<MobileNavCtx>(
    () => ({ isOpen, open, close, toggle }),
    [isOpen, open, close, toggle],
  )

  return <MobileNavContext.Provider value={value}>{children}</MobileNavContext.Provider>
}
