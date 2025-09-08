import clsx from "clsx"
import styles from "../styles/Dropdown.module.scss"
import { RMRoot } from "../vendor/radix"
import type { RootProps } from "../model/types"
import { DropdownCtx } from "../model/context"

export function Root({
  variant = "primary",
  // size = "regular",
  theme = "auto",
  className,
  children,
  ...rest
}: RootProps) {
  return (
    <RMRoot modal={false} {...rest}>
      <div
        className={clsx(styles.scope, className)}
        data-variant={variant}
        data-theme={theme}
        // data-size={size}
      >
        <DropdownCtx.Provider value={{ variant, theme }}>{children}</DropdownCtx.Provider>
      </div>
    </RMRoot>
  )
}
