import { RMRadioItem, RMItemIndicator } from "../vendor/radix"
import type { RadioItemProps } from "../model/types"
import styles from "../styles/Dropdown.module.scss"
import clsx from "clsx"
import { forwardRef } from "react"
import CheckIcon from "@shared/assets/icons/check.svg?react"

export const RadioItem = forwardRef<HTMLDivElement, RadioItemProps>(function RadioItem(
  {
    value,
    className,
    children,
    onSelect,
    showIndicator = true,
    indicatorPlacement = "right",
    indicator,
    ...rest
  },
  ref,
) {
  return (
    <RMRadioItem
      ref={ref}
      value={value}
      onSelect={onSelect}
      data-kind="radio"
      data-indicator={showIndicator ? indicatorPlacement : "none"}
      className={clsx(styles.item, className)}
      {...rest}
    >
      <RMItemIndicator className={styles.indicator}>{indicator ?? <CheckIcon />}</RMItemIndicator>
      <span className={styles.itemLabel}>{children}</span>
    </RMRadioItem>
  )
})
