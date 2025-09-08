import type { MouseEvent } from "react"

import clsx from "clsx"
import type { SelectOption as OptionType } from "../Select.types"
import styles from "../styles/Select.module.scss"

interface Props {
  option: OptionType
  isSelected: boolean
  isFocused: boolean
  onSelect: (option: OptionType) => void
}

export const SelectOption = ({ option, isSelected, isFocused, onSelect }: Props) => {
  const handleOptionClick = (e: MouseEvent<HTMLLIElement>) => {
    e.preventDefault()
    e.stopPropagation()
    onSelect(option)
  }

  return (
    <li
      role="option"
      aria-selected={isSelected}
      className={clsx(styles.option, {
        [styles.selected]: isSelected,
        [styles.focused]: isFocused,
        [styles.disabled]: option.disabled,
      })}
      tabIndex={-1}
      onMouseDown={option.disabled ? undefined : handleOptionClick}
    >
      {option.icon && <span className={styles.optionIcon}>{option.icon}</span>}
      {option.label}
    </li>
  )
}

// import clsx from "clsx"
// import type { SelectOption } from "../types"
// import styles from "../styles/Select.module.scss"

// interface Props {
//   option: SelectOption
//   isSelected: boolean
//   isFocused: boolean
//   onSelect: () => void
// }

// export const SelectOptionItem = ({ option, isSelected, isFocused, onSelect }: Props) => {
//   return (
//     <li
//       role="option"
//       aria-selected={isSelected}
//       className={clsx(styles.option, {
//         [styles.selected]: isSelected,
//         [styles.focused]: isFocused,
//         [styles.disabled]: option.disabled,
//       })}
//       tabIndex={-1}
//       onMouseDown={(e) => {
//         e.preventDefault()
//         if (!option.disabled) onSelect()
//       }}
//     >
//       {option.icon && <span className={styles.optionIcon}>{option.icon}</span>}
//       {option.label}
//     </li>
//   )
// }
