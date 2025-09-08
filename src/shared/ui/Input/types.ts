import type { InputHTMLAttributes, ReactElement, SVGProps } from "react"

export type InputStyle = "outlined" | "filled" | "underlined"
export type InputSize = "sm" | "md" | "lg"

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  id?: string
  label?: string
  required?: boolean
  showAsterisk?: boolean // * возле label (если required)
  error?: string
  iconLeft?: ReactElement<SVGProps<SVGSVGElement>>
  iconRight?: ReactElement<SVGProps<SVGSVGElement>>
  onIconRightClick?: () => void
  fullWidth?: boolean
  className?: string
  inputStyle?: InputStyle
  size?: InputSize
}
