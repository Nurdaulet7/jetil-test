import { RMItem } from "../vendor/radix"
import clsx from "clsx"
import styles from "../styles/Dropdown.module.scss"
import type { ItemProps } from "../model/types"
import { forwardRef } from "react"

export const Item = forwardRef<HTMLDivElement, ItemProps>(function Item(
  { disabled, active, className, onSelect, asChild = false, children, ...rest },
  ref,
) {
  return (
    <RMItem
      ref={ref}
      disabled={disabled}
      asChild={asChild}
      onSelect={(e) => {
        if (disabled) {
          e.preventDefault()
          return
        }
        onSelect?.(e)
      }}
      className={clsx(styles.item, active && styles.active, className)}
      {...rest}
    >
      {children}
    </RMItem>
  )
})
