import { useMobileNav } from "../model/context"
import { SIDEBAR_ID } from "../model/constants"
import styles from "../styles/BurgerButton.module.scss"

export function BurgerButton() {
  const { isOpen, toggle } = useMobileNav()
  return (
    <button
      type="button"
      className={styles.burger}
      aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
      aria-expanded={isOpen}
      aria-controls={SIDEBAR_ID}
      onClick={toggle}
    >
      <span className={styles.bar} />
    </button>
  )
}
