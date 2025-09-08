import { Link } from "react-router-dom"
import type { LinkButtonProps } from "../types"
import clsx from "clsx"
import styles from "../styles/Button.module.scss"

export const LinkButton = ({
  href,
  target,
  rel,
  children,
  visualStyle = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  className,
  ...rest
}: LinkButtonProps) => {
  const isExternal = target === "_blank" || href.startsWith("http")

  const sharedProps = {
    className: clsx(
      styles.button,
      styles[`style-${visualStyle}`],
      styles[`size-${size}`],
      {
        [styles.fullWidth]: fullWidth,
        [styles.loading]: loading,
      },
      className,
    ),
    "aria-disabled": loading ? true : undefined,
    tabIndex: loading ? -1 : undefined,
    ...rest,
  }

  if (isExternal) {
    return (
      <a href={href} target={target} rel={rel || "noopener noreferrer"} {...sharedProps}>
        {children}
        {loading && <span className={styles.loader} />}
      </a>
    )
  }

  return (
    <Link to={href} {...sharedProps}>
      {children}
      {loading && <span className={styles.loader} />}
    </Link>
  )
}
