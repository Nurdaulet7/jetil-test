import clsx from "clsx"
import styles from "../styles/Avatar.module.scss"
import { getInitials } from "@shared/lib/strings/getInitials"

type Size = "sm" | "md" | "lg"

type Props = {
  src?: string
  name?: string
  initials?: string
  size?: Size // sm=36, md=48, lg=64
  className?: string
  title?: string
  "aria-hidden"?: boolean
}

export function Avatar({ src, name, initials, size = "md", className, title, ...rest }: Props) {
  const computed = initials ?? (name ? getInitials(name) : "U")
  return (
    <span className={clsx(styles.avatar, styles[size], className)} title={title} {...rest}>
      {src ? (
        <img src={src} alt="" className={styles.img} loading="lazy" decoding="async" />
      ) : (
        <span className={styles.fallback} aria-hidden>
          {computed}
        </span>
      )}
    </span>
  )
}
