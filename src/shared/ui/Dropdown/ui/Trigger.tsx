import { RMTrigger } from "../vendor/radix"
import clsx from "clsx"
import Chevron from "@shared/assets/icons/arrow-down.svg?react"
import styles from "../styles/Dropdown.module.scss"
import type { TriggerProps } from "../model/types"
import { forwardRef } from "react"

export const Trigger = forwardRef<HTMLButtonElement, TriggerProps>(function Trigger(
  { withChevron = true, chevronIcon, active, className, children, ...rest },
  ref,
) {
  return (
    <RMTrigger asChild>
      <button
        type="button"
        ref={ref}
        className={clsx(styles.trigger, active && styles.active, className)}
        {...rest}
      >
        <span className={styles.triggerInner}>{children}</span>
        {withChevron ? (chevronIcon ?? <Chevron className={styles.chevron} />) : null}
      </button>
    </RMTrigger>
  )
})
