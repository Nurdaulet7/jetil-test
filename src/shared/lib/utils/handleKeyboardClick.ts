import type { KeyboardEvent } from "react"

export const handleKeyboardClick = (e: KeyboardEvent, cb?: () => void) => {
  if (e.key === "Enter" || e.key === " ") {
    cb?.()
  }
}
