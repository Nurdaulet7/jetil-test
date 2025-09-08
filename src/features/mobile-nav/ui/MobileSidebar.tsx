import { useEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { useLocation } from "react-router-dom"
import { useMobileNav } from "../model/context"
import styles from "../styles/MobileSidebar.module.scss"
import { Overlay } from "@shared/ui/Overlay"
import MobileNavContent from "./MobileNavContent"
import SidebarHeader from "./SidebarHeader"

import { SIDEBAR_ID } from "../model/constants"
import { useScrollLock } from "@shared/lib/dom/useScrollLock"
import { useFocusTrap } from "@shared/lib/a11y/useFocusTrap"

type User = { firstName?: string; lastName?: string; email?: string; photoUrl?: string }

export default function MobileSidebar({ isAuth, user }: { isAuth: boolean; user?: User }) {
  const { isOpen, close } = useMobileNav()
  const location = useLocation()

  const panelRef = useRef<HTMLDivElement>(null)
  const [returnFocusTo, setReturnFocusTo] = useState<HTMLElement | null>(null)

  useEffect(() => {
    if (isOpen) close()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location])

  useEffect(() => {
    if (typeof document === "undefined") return
    if (isOpen) setReturnFocusTo(document.activeElement as HTMLElement | null)
  }, [isOpen])

  useScrollLock(isOpen)

  useFocusTrap<HTMLDivElement>(panelRef, { active: isOpen, onEscape: close, returnFocusTo })

  const portal = useMemo(() => (typeof document !== "undefined" ? document.body : null), [])
  if (!portal) return null

  return createPortal(
    <>
      <Overlay open={isOpen} onClick={close} aria-hidden />

      <aside
        id={SIDEBAR_ID}
        className={styles.sidebar}
        data-open={isOpen ? "true" : "false"}
        role="dialog"
        aria-modal="true"
        aria-label="Навигация"
        onClick={(e) => e.stopPropagation()}
        ref={panelRef}
        tabIndex={-1}
      >
        <SidebarHeader />
        <div className={styles.content}>
          <MobileNavContent isAuth={isAuth} user={user} />
        </div>
      </aside>
    </>,
    portal,
  )
}
