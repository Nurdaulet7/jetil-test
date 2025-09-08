import { useCallback, useState } from "react"

export function useControllableList(
  controlled: string[] | undefined,
  onChange: ((ids: string[]) => void) | undefined,
  defaultValue: string[] = [],
) {
  const [inner, setInner] = useState<string[]>(defaultValue)
  const value = controlled ?? inner
  const setValue = useCallback(
    (ids: string[]) => {
      if (controlled === undefined) setInner(ids)
      onChange?.(ids)
    },
    [controlled, onChange],
  )
  return [value, setValue] as const
}
