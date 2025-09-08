import type { TextareaHTMLAttributes } from "react"

export type TextareaSize = "sm" | "md" | "lg"
export type TextareaVariant = "outlined" | "filled"

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
  id?: string
  label?: string
  required?: boolean
  showAsterisk?: boolean
  error?: string
  fullWidth?: boolean
  size?: TextareaSize
  variant?: TextareaVariant
  className?: string
}
