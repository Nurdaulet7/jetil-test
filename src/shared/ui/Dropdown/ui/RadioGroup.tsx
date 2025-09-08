import { RMRadioGroup } from "../vendor/radix"
import type { RadioGroupProps } from "../model/types"

export function RadioGroup({ value, onValueChange, name, className, children }: RadioGroupProps) {
  return (
    <RMRadioGroup
      value={value}
      onValueChange={onValueChange}
      className={className}
      data-name={name}
    >
      {children}
    </RMRadioGroup>
  )
}
