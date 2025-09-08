import { useCallback } from "react"
import type { SelectOption } from "../Select.types"

interface Props {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  focusedIndex: number | null
  setFocusedIndex: (index: number | null) => void
  options: SelectOption[]
  onSelect: (option: SelectOption) => void
}

export const useKeyboardNavigation = ({
  isOpen,
  setIsOpen,
  focusedIndex,
  setFocusedIndex,
  options,
  onSelect,
}: Props) => {
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault()
          setIsOpen(true)
          setFocusedIndex(
            // focusedIndex === null ? 0 : Math.min(focusedIndex + 1, options.length - 1),
            focusedIndex === null ? 0 : (focusedIndex + 1) % options.length,
          )
          break
        case "ArrowUp":
          e.preventDefault()
          setIsOpen(true)
          setFocusedIndex(
            // focusedIndex === null ? options.length - 1 : Math.max(focusedIndex - 1, 0),
            focusedIndex === null || focusedIndex === 0
              ? options.length - 1
              : Math.max(focusedIndex - 1, 0),
          )
          break
        case "Enter":
        case " ":
          if (isOpen && focusedIndex !== null) {
            e.preventDefault()
            onSelect(options[focusedIndex])
          } else {
            e.preventDefault()
            setIsOpen(true)
            setFocusedIndex(0)
          }
          break
        case "Escape":
          e.preventDefault()
          setIsOpen(false)
          break
      }
    },
    [isOpen, focusedIndex, options, onSelect, setIsOpen, setFocusedIndex],
  )

  return {
    handleKeyDown,
    focusedIndex,
    setFocusedIndex,
  }
}
