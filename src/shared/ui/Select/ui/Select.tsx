import { useId, useRef, useState } from "react"
import clsx from "clsx"
import ArrowDownIcon from "@shared/assets/icons/arrow-down.svg?react"

import type { SelectProps } from "../Select.types"
import { SelectLabel } from "../components/SelectLabel"
import { SelectDropdown } from "../components/SelectDropdown"
import { useClickOutside } from "../hooks/useClickOutside"
import { useSelectValue } from "../hooks/useSelectValue"
import { useKeyboardNavigation } from "../hooks/useKeyboardNavigation"
import styles from "../styles/Select.module.scss"
import { SelectErrorMessage } from "../components/SelectErrorMessage"

export const Select = ({
  id,
  label,
  options,
  value,
  defaultValue,
  onChange,
  placeholder = "Select...",
  required = false,
  showAsterisk = false,
  error,
  disabled = false,
  readOnly = false,
  loading = false,
  fullWidth = false,
  size = "md",
  className,
}: SelectProps) => {
  const generatedId = useId()
  const selectId = id ?? generatedId
  const labelId = `${selectId}-label`
  const listboxId = `${selectId}-listbox`
  const errorId = `${selectId}-error`

  const containerRef = useRef<HTMLDivElement>(null)
  const dropdownRef = useRef<HTMLUListElement>(null)

  const [isOpen, setIsOpen] = useState(false)

  const { currentValue, setCurrentValue, selectedOption, isControlled } = useSelectValue({
    value,
    defaultValue,
    options,
  })

  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)

  const { handleKeyDown } = useKeyboardNavigation({
    isOpen,
    setIsOpen,
    options,
    onSelect: handleSelect,
    focusedIndex,
    setFocusedIndex,
  })

  useClickOutside(containerRef, () => setIsOpen(false))

  function handleSelect(val: (typeof options)[number]) {
    if (val.disabled || disabled || readOnly || loading) return
    if (!isControlled) setCurrentValue(val.value)
    onChange?.(val.value)
    setIsOpen(false)
  }

  const toggleOpen = () => {
    if (disabled || readOnly || loading) return
    setIsOpen((prev) => !prev)
  }

  return (
    <div
      className={clsx(styles.wrapper, styles[`size-${size}`], {
        [styles.fullWidth]: fullWidth,
      })}
    >
      <SelectLabel
        id={labelId}
        label={label}
        required={required}
        showAsterisk={showAsterisk}
        size={size}
        error={error}
      />

      <div
        ref={containerRef}
        id={selectId}
        role="combobox"
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-expanded={isOpen}
        aria-labelledby={labelId}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={clsx(
          styles.selectContainer,
          styles[`size-${size}`],
          {
            [styles.disabled]: disabled,
            [styles.readOnly]: readOnly,
            [styles.loading]: loading,
            [styles.error]: !!error,
            [styles.open]: isOpen,
          },
          className,
        )}
        tabIndex={disabled ? -1 : 0}
        onMouseDown={(e) => {
          e.preventDefault()
          toggleOpen()
        }}
        onKeyDown={handleKeyDown}
        onBlur={(e) => {
          const nextFocusedElement = e.relatedTarget as HTMLElement | null
          if (!containerRef.current?.contains(nextFocusedElement)) {
            setIsOpen(false)
          }
        }}
      >
        <span className={styles.selectedValue}>
          {loading ? (
            "Loading..."
          ) : selectedOption ? (
            selectedOption.label
          ) : (
            <span className={styles.placeholder}>{placeholder}</span>
          )}
        </span>
        {loading ? (
          <span className={styles.loader} />
        ) : (
          <ArrowDownIcon className={styles.arrow} aria-hidden="true" />
        )}
      </div>

      {isOpen && !loading && (
        <SelectDropdown
          options={options}
          currentValue={currentValue}
          focusedIndex={focusedIndex}
          onSelect={handleSelect}
          dropdownRef={dropdownRef}
          listboxId={listboxId}
          labelId={labelId}
        />
      )}

      <SelectErrorMessage error={error} errorId={errorId} />
    </div>
  )
}
