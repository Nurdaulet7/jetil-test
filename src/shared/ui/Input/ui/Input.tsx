import type { InputProps } from "../types"
import { useId } from "react"
import clsx from "clsx"
// import styles from "../styles/Old.module.scss"
import styles from "../styles/Input.module.scss"
import { handleKeyboardClick } from "@shared/lib/utils/handleKeyboardClick"

export const Input = ({
  id,
  label,
  required = false,
  showAsterisk = false,
  error,
  iconLeft,
  iconRight,
  onIconRightClick,
  fullWidth = false,
  className,
  inputStyle = "outlined",
  size = "md",
  ...rest
}: InputProps) => {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  const hasError = !!error
  const inputAriaProps = {
    "aria-invalid": hasError || undefined,
    "aria-describedby": hasError ? errorId : undefined,
  }

  const iconRightClass = clsx(styles.iconRight, {
    [styles.clickable]: !!onIconRightClick,
  })

  return (
    <div
      className={clsx(styles.wrapper, styles[`size-${size}`], { [styles.fullWidth]: fullWidth })}
    >
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && showAsterisk && <span className={styles.asterisk}>*</span>}
        </label>
      )}

      <div
        className={clsx(
          styles.inputContainer,
          styles[`size-${size}`],
          styles[inputStyle],
          {
            [styles.error]: Boolean(error),
            [styles.withIconLeft]: !!iconLeft,
            [styles.withIconRight]: !!iconRight,
          },
          className,
        )}
      >
        {iconLeft && <span className={styles.iconLeft}>{iconLeft}</span>}

        <input
          id={inputId}
          className={styles.input}
          required={required}
          {...rest}
          {...inputAriaProps}
        />

        {iconRight && (
          <span
            className={iconRightClass}
            onClick={onIconRightClick}
            role={onIconRightClick ? "button" : undefined}
            tabIndex={onIconRightClick ? 0 : undefined}
            onKeyDown={(e) => handleKeyboardClick(e, onIconRightClick)}
          >
            {iconRight}
          </span>
        )}
      </div>

      {hasError && (
        <p id={errorId} className={styles.errorMessage}>
          {error}
        </p>
      )}
    </div>
  )
}
