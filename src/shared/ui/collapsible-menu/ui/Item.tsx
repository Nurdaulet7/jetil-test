import clsx from "clsx"
import { NavLink } from "react-router-dom"
import styles from "../styles/CollapsibleMenu.module.scss"
import type { ItemProps, ButtonItemProps, AnchorItemProps, RouterItemProps } from "../model/types"
import type { JSX } from "react"

const INTERNAL_KEYS = new Set([
  "active",
  "variant",
  "leftIcon",
  "rightAddon",
  "className",
  "children",
  "as",
])

function sanitize<T extends Record<string, unknown>>(obj: T): T {
  const out: Record<string, unknown> = {}
  for (const k in obj) {
    if (!INTERNAL_KEYS.has(k)) out[k] = obj[k]
  }
  return out as T
}

export function Item(props: ButtonItemProps): JSX.Element
export function Item(props: AnchorItemProps): JSX.Element
export function Item(props: RouterItemProps): JSX.Element
export function Item(props: ItemProps): JSX.Element {
  const { leftIcon, rightAddon, active, className, children, variant } = props

  const content = (
    <>
      <span className={styles.left}>
        {leftIcon && <span className={styles.icon}>{leftIcon}</span>}
        <span className={styles.title}>{children}</span>
      </span>
      {rightAddon && <span className={styles.addon}>{rightAddon}</span>}
    </>
  )

  // anchor
  if (props.as === "a" && props.to) {
    const { to, ...rest } = props as AnchorItemProps & Record<string, unknown>
    const anchorProps = sanitize(rest)

    return (
      <li
        className={styles.item}
        data-active={active ? "true" : undefined}
        {...(variant ? { "data-variant": variant } : {})}
      >
        <a href={to} className={clsx(styles.link, className)} {...anchorProps}>
          {content}
        </a>
      </li>
    )
  }

  if ("to" in props && props.to && props.as !== "a") {
    const { to, ...rest } = props as RouterItemProps & Record<string, unknown>
    const linkProps = sanitize(rest)

    return (
      <li
        className={styles.item}
        data-active={active ? "true" : undefined}
        {...(variant ? { "data-variant": variant } : {})}
      >
        <NavLink
          to={to}
          className={({ isActive }) =>
            clsx(styles.link, className, (active ?? isActive) && styles.active)
          }
          {...linkProps}
        >
          {content}
        </NavLink>
      </li>
    )
  }

  const buttonProps = sanitize(props as ButtonItemProps & Record<string, unknown>)
  return (
    <li
      className={styles.item}
      data-active={active ? "true" : undefined}
      {...(variant ? { "data-variant": variant } : {})}
    >
      <button type="button" className={clsx(styles.link, className)} {...buttonProps}>
        {content}
      </button>
    </li>
  )
}
