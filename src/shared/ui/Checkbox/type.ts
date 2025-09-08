import type { InputHTMLAttributes, ReactNode } from "react"

export type CheckboxSize = "sm" | "md" | "lg"

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "size"> {
  checked: boolean
  onChange?: (checked: boolean) => void
  label?: string | ReactNode
  error?: string
  className?: string
  required?: boolean
  "aria-label"?: string
  size?: CheckboxSize
}
