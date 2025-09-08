import { useEffect, useId, useMemo } from "react"
import clsx from "clsx"
import { useCM } from "../model/context"
import type { SectionProps } from "../model/types"
import styles from "../styles/CollapsibleMenu.module.scss"
import Chevron from "@shared/assets/icons/arrow-down.svg?react"

export function Section({
  id,
  title,
  leftIcon,
  rightAddon,
  caret = true,
  variant,
  open,
  defaultOpen,
  onOpenChange,
  active,
  className,
  children,
}: SectionProps) {
  const cm = useCM()
  const panelId = useId()
  const isControlled = typeof open === "boolean"
  const isOpen = isControlled ? !!open : cm.openIds.includes(id)

  useEffect(() => {
    if (defaultOpen && !isControlled && !cm.openIds.includes(id)) {
      cm.setOpen(id, true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // только на маунт

  const toggle = () => (isControlled ? onOpenChange?.(!isOpen) : cm.setOpen(id, !isOpen))
  const label = useMemo(() => (typeof title === "string" ? title : undefined), [title])

  return (
    <li
      className={clsx(styles.section, className)}
      data-open={isOpen ? "true" : "false"}
      data-active={active ? "true" : undefined}
      {...(variant ? { "data-variant": variant } : {})}
    >
      <button
        type="button"
        className={styles.sectionButton}
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={label}
        onClick={toggle}
        data-active={active ? "true" : undefined}
      >
        <span className={styles.left}>
          {leftIcon && <span className={styles.icon}>{leftIcon}</span>}
          <span className={styles.title}>{title}</span>
        </span>

        <span className={styles.right}>
          {rightAddon && <span className={styles.addon}>{rightAddon}</span>}
          {caret !== false && (
            <span className={styles.caretWrap}>
              {typeof caret === "boolean" ? (
                <Chevron className={styles.caret} aria-hidden />
              ) : (
                caret
              )}
            </span>
          )}
        </span>
      </button>

      <div id={panelId} role="group" className={styles.panel} data-open={isOpen ? "true" : "false"}>
        <ul className={styles.subList}>{children}</ul>
      </div>
    </li>
  )
}
