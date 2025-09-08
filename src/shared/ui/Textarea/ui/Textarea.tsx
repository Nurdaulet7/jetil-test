import { useId } from "react"
import type { TextareaProps } from "../types"
import styles from "../styles/Textarea.module.scss"
import clsx from "clsx"

export const Textarea = ({
  id,
  label,
  required = false,
  showAsterisk = false,
  error,
  size = "md",
  variant = "outlined",
  fullWidth = false,
  className,
  ...rest
}: TextareaProps) => {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const errorId = `${textareaId}-error`

  const hasError = Boolean(error)

  const textareaAriaProps = {
    "aria-invalid": hasError || undefined,
    "aria-describedby": hasError ? errorId : undefined,
  }

  return (
    <div
      className={clsx(styles.wrapper, { [styles.fullWidth]: fullWidth }, styles[`size-${size}`])}
    >
      {label && (
        <label htmlFor={textareaId} className={styles.label}>
          {label}
          {required && showAsterisk && <span className={styles.asterisk}>*</span>}
        </label>
      )}

      <div
        className={clsx(
          styles.textareaContainer,
          styles[variant],
          { [styles.error]: hasError },
          className,
        )}
      >
        <textarea
          id={textareaId}
          className={clsx(styles.textarea, styles[`size-${size}`])}
          required={required}
          {...rest}
          {...textareaAriaProps}
        />
      </div>

      {hasError && (
        <p id={errorId} className={styles.errorMessage}>
          {error}
        </p>
      )}
    </div>
  )
}
