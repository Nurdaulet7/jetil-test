import { type FC } from "react"
import clsx from "clsx"
import styles from "../styles/Select.module.scss"

interface Props {
  id: string
  label?: string
  required?: boolean
  showAsterisk?: boolean
  size?: "sm" | "md" | "lg"
  error?: string
  className?: string
}

export const SelectLabel: FC<Props> = ({
  id,
  label,
  required = false,
  showAsterisk = false,
  size = "md",
  error,
  className,
}) => {
  if (!label) return null

  return (
    <label
      id={id}
      htmlFor={id}
      className={clsx(styles.label, styles[`size-${size}`], className)}
      aria-invalid={!!error}
    >
      {label}
      {required && showAsterisk && <span className={styles.asterisk}>*</span>}
    </label>
  )
}
