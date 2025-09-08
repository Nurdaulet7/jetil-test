import type { ToggleProps } from "../types"
import styles from "../styles/Toggle.module.scss"
import clsx from "clsx"

export const Toggle = ({
  checked,
  onToggle,
  disabled = false,
  id,
  size = "md",
  className,
  "aria-label": ariaLabel = "Toggle switch",
  ...rest
}: ToggleProps) => {
  const handleClick = () => {
    if (disabled) return
    onToggle?.(!checked)
  }

  return (
    <button
      type="button"
      id={id}
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      className={clsx(
        styles.toggle,
        styles[`toggle--${size}`],
        checked && styles["toggle--checked"],
        disabled && styles["toggle--disabled"],
        className,
      )}
      onClick={handleClick}
      {...rest}
    >
      <span className={styles["toggle__thumb"]} />
    </button>
  )
}
