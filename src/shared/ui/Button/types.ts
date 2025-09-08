import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactElement, SVGProps } from "react"

export type VisualStyle = "primary" | "secondary" | "outline" | "ghost"
export type ButtonSize = "sm" | "md" | "lg"

interface BaseButtonProps {
  visualStyle?: VisualStyle
  size?: ButtonSize
  fullWidth?: boolean
  loading?: boolean
  className?: string
}

export interface ButtonProps extends BaseButtonProps, ButtonHTMLAttributes<HTMLButtonElement> {}

export interface LinkButtonProps extends BaseButtonProps, AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
}

export interface IconButtonProps
  extends BaseButtonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "loading"> {
  icon: ReactElement<SVGProps<SVGSVGElement>>
  "aria-label": string
}
