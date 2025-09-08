import clsx from "clsx"
import type { ButtonProps } from "../types"
import styles from "../styles/Button.module.scss"

export const Button = ({
  children,
  visualStyle = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  className,
  disabled,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={clsx(
        styles.button,
        styles[`style-${visualStyle}`],
        styles[`size-${size}`],
        {
          [styles.fullWidth]: fullWidth,
          [styles.loading]: loading,
        },
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && "Loading..."}
      {loading ? <span className={styles.loader} /> : children}
    </button>
  )
}
