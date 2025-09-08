import type { ButtonHTMLAttributes } from "react"

type NativeButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "onToggle">

export type ToggleSize = "sm" | "md" | "lg"

export interface ToggleProps extends NativeButtonProps {
  checked: boolean
  onToggle?: (checked: boolean) => void
  disabled?: boolean
  size?: ToggleSize
  id?: string
  "aria-label"?: string
}
