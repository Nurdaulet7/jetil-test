import clsx from "clsx"
import type { IconButtonProps } from "../types"
import styles from "../styles/Button.module.scss"

export const IconButton = ({
  icon,
  visualStyle = "primary",
  size = "md",
  className,
  "aria-label": ariaLabel,
  ...rest
}: IconButtonProps) => {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className={clsx(
        styles.button,
        styles.iconOnly,
        styles[`style-${visualStyle}`],
        styles[`size-${size}`],
        className,
      )}
      {...rest}
    >
      {icon}
    </button>
  )
}
