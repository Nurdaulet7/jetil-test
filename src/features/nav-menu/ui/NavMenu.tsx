import clsx from "clsx"
import { NavLink } from "react-router-dom"
import { navMenu } from "../model/menu.config"
import { selectNavForUser } from "../model/selectors"
import { NavDropdown } from "./NavDropdown"
import styles from "../styles/NavMenu.module.scss"

type Props = {
  className?: string
  isAuth: boolean
}

export const NavMenu = ({ className, isAuth }: Props) => {
  const menu = selectNavForUser(navMenu, { isAuth })

  return (
    <nav className={clsx(styles.nav, className)} aria-label="Main navigation">
      <ul className={styles.list}>
        {menu.map((item) => {
          if (item.children?.length) {
            return (
              <li key={item.id} className={styles.item}>
                <NavDropdown item={item} />
              </li>
            )
          }

          if (item.to) {
            return (
              <li key={item.id} className={styles.item}>
                <NavLink
                  to={item.to}
                  end={item.match === "exact"} // ← точное совпадение пути по конфигу
                  className={({ isActive }) => clsx(styles.link, isActive && styles.active)}
                >
                  {item.label}
                </NavLink>
              </li>
            )
          }

          return null
        })}
      </ul>
    </nav>
  )
}
