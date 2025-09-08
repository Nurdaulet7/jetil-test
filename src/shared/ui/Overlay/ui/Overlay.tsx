import clsx from "clsx"
import styles from "../styles/Overlay.module.scss"

type Props = {
  open: boolean
  onClick?: () => void
  className?: string
  "aria-hidden"?: boolean
}

export function Overlay({ open, onClick, className, ...rest }: Props) {
  return (
    <div
      className={clsx(styles.overlay, className)}
      data-open={open ? "true" : "false"}
      onClick={onClick}
      {...rest}
    />
  )
}
