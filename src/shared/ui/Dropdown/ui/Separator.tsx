import { RMSeparator } from "../vendor/radix"
import styles from "../styles/Dropdown.module.scss"
import clsx from "clsx"

export function Separator({ className }: { className?: string }) {
  return <RMSeparator className={clsx(styles.separator, className)} />
}
