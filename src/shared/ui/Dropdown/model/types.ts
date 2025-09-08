import type { ReactNode } from "react"
import type { RMRadioItem } from "../vendor/radix"

export type Variant = "primary" | "accent"
export type Side = "top" | "right" | "bottom" | "left"
export type Align = "start" | "center" | "end"
export type Theme = "auto" | "light" | "dark"
// export type Size = "compact" | "regular" | "large" // оставил на будущее

export type RootProps = {
  variant?: Variant
  // size?: Size
  theme?: Theme
  className?: string
  children: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export type TriggerProps = {
  withChevron?: boolean
  chevronIcon?: ReactNode
  active?: boolean
  className?: string
  children: ReactNode
} & React.ButtonHTMLAttributes<HTMLButtonElement>

export type MenuProps = {
  variant?: Variant
  side?: Side
  align?: Align
  className?: string
  children: ReactNode
  inPlace?: boolean
  offset?: number
} & React.HTMLAttributes<HTMLDivElement>

// export type ItemProps = {
//   disabled?: boolean
//   active?: boolean
//   className?: string
//   onSelect?: NonNullable<React.ComponentProps<typeof RMItem>["onSelect"]>
//   asChild?: boolean
//   children: ReactNode
// } & Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect">

export type ItemProps = {
  disabled?: boolean
  active?: boolean
  className?: string
  onSelect?: (event: Event) => void // тип Radix
  asChild?: boolean
  children: React.ReactNode
} & Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect">

export type RadioGroupProps = {
  value: string
  onValueChange: (v: string) => void
  name?: string
  className?: string
  children: ReactNode
}

export type RadioItemProps = {
  value: string
  className?: string
  children: ReactNode
  onSelect?: NonNullable<React.ComponentProps<typeof RMRadioItem>["onSelect"]>
  showIndicator?: boolean
  indicatorPlacement?: "left" | "right"
  indicator?: ReactNode
} & Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect">

export type SubMenuProps = {
  variant?: Variant
  className?: string
  children: ReactNode
  offset?: number
} & React.HTMLAttributes<HTMLDivElement>

export type SubTriggerProps = {
  className?: string
  children: ReactNode
  caret?: ReactNode
} & React.ButtonHTMLAttributes<HTMLButtonElement>
