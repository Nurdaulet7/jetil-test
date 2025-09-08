import type { ReactElement, SVGProps } from "react"

export type SelectSize = "sm" | "md" | "lg"

export type SelectValue = string | number

export interface SelectOption {
  label: string
  value: string | number
  disabled?: boolean
  icon?: ReactElement<SVGProps<SVGSVGElement>>
}

export interface SelectProps {
  id?: string
  label?: string
  options: SelectOption[]
  value?: string | number
  defaultValue?: string | number
  onChange?: (value: SelectValue) => void

  placeholder?: string
  required?: boolean
  showAsterisk?: boolean
  error?: string
  disabled?: boolean
  readOnly?: boolean
  loading?: boolean

  fullWidth?: boolean
  size?: SelectSize
  className?: string
}
