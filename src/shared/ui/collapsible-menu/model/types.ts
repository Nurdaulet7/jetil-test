import type { ReactNode, HTMLAttributes, ButtonHTMLAttributes } from "react"
import type { NavLinkProps } from "react-router-dom"

export type CMMode = "multi" | "single"
export type CMVariant = "primary" | "accent"
export type CMContextKind = "default" | "sidebar"

export type RootProps = {
  as?: "nav" | "div"
  "aria-label"?: string
  "aria-labelledby"?: string
  mode?: CMMode
  variant?: CMVariant
  context?: CMContextKind
  defaultOpenIds?: string[]
  openIds?: string[]
  onOpenChange?: (ids: string[]) => void
  className?: string
  children: ReactNode
} & Omit<HTMLAttributes<HTMLElement>, "onChange">

export type SectionProps = {
  id: string
  title: ReactNode
  leftIcon?: ReactNode
  rightAddon?: ReactNode
  caret?: boolean | ReactNode // ✨ false — скрыть; ReactNode — свой
  variant?: CMVariant // ✨ переопределит корневой
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  active?: boolean
  className?: string
  children: ReactNode // как правило <Item/> или любой контент
}

/** Варианты Item с корректной типизацией без any */
type CommonItem = {
  leftIcon?: ReactNode
  rightAddon?: ReactNode
  active?: boolean
  className?: string
  children: ReactNode
  variant?: CMVariant // ✨ можно переопределить цвет на уровне айтема
}

export type ButtonItemProps = CommonItem & {
  as?: "button"
  to?: undefined
} & ButtonHTMLAttributes<HTMLButtonElement>

export type AnchorItemProps = CommonItem & {
  as: "a"
  to: string
} & React.AnchorHTMLAttributes<HTMLAnchorElement>

export type RouterItemProps = CommonItem & {
  as?: "router" | undefined // по умолчанию router если есть to
  to: string
} & Omit<NavLinkProps, "to" | "className" | "children">

export type ItemProps = ButtonItemProps | AnchorItemProps | RouterItemProps
