import { useMemo, useState } from "react"
import type { SelectOption, SelectValue } from "../Select.types"

interface Props {
  value?: string | number
  defaultValue?: string | number
  options: SelectOption[]
  onChange?: (value: SelectValue) => void
}

export const useSelectValue = ({ value, defaultValue, options, onChange }: Props) => {
  const isControlled = value !== undefined
  const [internalValue, setInternalValue] = useState<string | number | undefined>(defaultValue)

  const currentValue = isControlled ? value : internalValue
  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === currentValue),
    [options, currentValue],
  )

  const setCurrentValue = (val: string | number) => {
    if (!isControlled) setInternalValue(val)
    onChange?.(val)
  }

  return {
    currentValue,
    selectedOption,
    setCurrentValue,
    isControlled,
  }
}
