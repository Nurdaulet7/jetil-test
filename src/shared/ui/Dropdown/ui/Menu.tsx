import { RMPortal, RMContent } from "../vendor/radix"
import clsx from "clsx"
import styles from "../styles/Dropdown.module.scss"
import type { MenuProps } from "../model/types"
import { useDropdownCtx } from "../model/context"

export function Menu({
  variant,
  side = "bottom",
  align = "end",
  className,
  children,
  offset,
  ...rest
}: MenuProps) {
  const { theme, variant: vFromCtx } = useDropdownCtx()
  const v = variant ?? vFromCtx

  return (
    <RMPortal>
      <RMContent
        side={side}
        align={align}
        sideOffset={offset ?? 0}
        collisionPadding={8}
        data-theme={theme}
        data-variant={v}
        className={clsx(styles.menu, className)}
        {...rest}
      >
        {children}
      </RMContent>
    </RMPortal>
  )
}
