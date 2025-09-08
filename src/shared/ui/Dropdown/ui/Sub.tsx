import { forwardRef } from "react"
import clsx from "clsx"
import { RMSub, RMSubTrigger, RMSubContent } from "../vendor/radix"
import { useDropdownCtx } from "../model/context"
import type { SubMenuProps, SubTriggerProps } from "../model/types"
import styles from "../styles/Dropdown.module.scss"
import Chevron from "@shared/assets/icons/arrow-down.svg?react"

export const Sub = RMSub

export const SubTrigger = forwardRef<HTMLButtonElement, SubTriggerProps>(function SubTrigger(
  { className, children, caret },
  ref,
) {
  return (
    <RMSubTrigger asChild>
      <button
        type="button"
        ref={ref}
        className={clsx(styles.item, styles.subTrigger, className)}
        aria-haspopup="menu"
      >
        <span className={styles.subLabel}>{children}</span>
        <span className={styles.subRight}>
          {caret ?? <Chevron className={styles.caretRight} aria-hidden />}
        </span>
      </button>
    </RMSubTrigger>
  )
})

export function SubMenu({ variant, className, children, offset, ...rest }: SubMenuProps) {
  const { theme, variant: vFromCtx } = useDropdownCtx()
  const v = variant ?? vFromCtx

  return (
    <RMSubContent
      sideOffset={offset ?? 8}
      collisionPadding={8}
      data-theme={theme}
      data-variant={v}
      className={clsx(styles.menu, styles.subMenu, className)}
      {...rest}
    >
      {children}
    </RMSubContent>
  )
}
