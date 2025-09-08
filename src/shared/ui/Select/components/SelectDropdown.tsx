import type { SelectOption as OptionType } from "../Select.types"
import { SelectOption } from "./SelectOption"
import styles from "../styles/Select.module.scss"

interface Props {
  options: OptionType[]
  currentValue: string | number | undefined
  focusedIndex: number | null
  onSelect: (option: OptionType) => void
  dropdownRef: React.RefObject<HTMLUListElement | null>
  listboxId: string
  labelId: string
}

export const SelectDropdown = ({
  options,
  currentValue,
  focusedIndex,
  onSelect,
  dropdownRef,
  listboxId,
  labelId,
}: Props) => {
  return (
    <ul
      ref={dropdownRef}
      id={listboxId}
      role="listbox"
      className={styles.dropdown}
      aria-labelledby={labelId}
    >
      {options.map((option, index) => (
        <SelectOption
          key={option.value}
          option={option}
          isSelected={option.value === currentValue}
          isFocused={index === focusedIndex}
          onSelect={onSelect}
        />
      ))}
    </ul>
  )
}
