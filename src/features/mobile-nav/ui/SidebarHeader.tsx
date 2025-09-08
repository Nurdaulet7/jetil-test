import { Logo } from "@shared/ui/Logo"
import styles from "../styles/MobileSidebar.module.scss"
import { useMobileNav } from "../model/context"
import CloseIcon from "@shared/assets/icons/close.svg?react"

const SidebarHeader = () => {
  const { close } = useMobileNav()

  return (
    <div className={styles.header}>
      <Logo />
      <button type="button" className={styles.close} onClick={close} aria-label="Закрыть меню">
        <CloseIcon />
      </button>
    </div>
  )
}

export default SidebarHeader
