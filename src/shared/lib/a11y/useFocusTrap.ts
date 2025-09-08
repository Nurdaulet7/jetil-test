// shared/lib/a11y/useFocusTrap.ts
import type React from "react"
import { useEffect } from "react"
import { queryFocusable } from "./queryFocusable"

type Options = {
  active: boolean
  onEscape?: () => void
  returnFocusTo?: HTMLElement | null
}

type AnyRef<T extends HTMLElement> = React.RefObject<T | null> | React.MutableRefObject<T | null>

export function useFocusTrap<T extends HTMLElement>(ref: AnyRef<T>, opts: Options) {
  const { active, onEscape, returnFocusTo } = opts

  useEffect(() => {
    const node = ref.current // T | null
    if (!active || !node) return

    const container: HTMLElement = node

    const list = queryFocusable(container)
    ;(list[0] ?? container).focus()

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault()
        onEscape?.()
        return
      }
      if (e.key !== "Tab") return

      const f = queryFocusable(container)
      if (f.length === 0) {
        e.preventDefault()
        return
      }

      const first = f[0]
      const last = f[f.length - 1]
      const activeEl = document.activeElement as HTMLElement | null

      if (e.shiftKey && activeEl === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && activeEl === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", onKeyDown, { capture: true })
    return () => document.removeEventListener("keydown", onKeyDown, { capture: true })
  }, [active, ref, onEscape])

  useEffect(() => {
    if (!active && returnFocusTo) returnFocusTo.focus?.()
  }, [active, returnFocusTo])
}
