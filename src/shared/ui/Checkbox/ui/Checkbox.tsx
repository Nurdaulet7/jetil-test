import { useId } from "react"
import styles from "../styles/Checkbox.module.scss"
import type { CheckboxProps } from "../type"
import CheckIcon from "@shared/assets/icons/check.svg?react"
import clsx from "clsx"

export const Checkbox = ({
  label,
  checked,
  onChange,
  disabled = false,
  error,
  required = false,
  id,
  size = "md",
  className,
  "aria-label": ariaLabel,
  ...rest
}: CheckboxProps) => {
  const generatedId = useId()
  const checkboxId = id ?? generatedId
  const errorId = `${checkboxId}-error`
  const hasError = Boolean(error)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return
    onChange?.(e.target.checked)
  }

  return (
    <div
      className={clsx(
        styles.wrapper,
        styles[`size-${size}`],
        hasError && styles.errorState,
        className,
      )}
    >
      <label htmlFor={checkboxId} className={clsx(styles.label, disabled && styles.disabled)}>
        <input
          type="checkbox"
          id={checkboxId}
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          required={required}
          aria-label={label ? undefined : ariaLabel}
          aria-describedby={hasError ? errorId : undefined}
          className={styles.input}
          {...rest}
        />
        <span className={styles.box}>
          <CheckIcon className={styles.checkIcon} />
        </span>
        {label && <span className={styles.text}>{label}</span>}
      </label>

      {hasError && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  )
}
