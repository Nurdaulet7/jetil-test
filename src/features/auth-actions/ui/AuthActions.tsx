import { NavLink } from "react-router-dom"
import { RoutePath } from "@shared/config/routeConfig/routePaths"
import styles from "../styles/AuthActions.module.scss"
import UserIcon from "@shared/assets/icons/userCircleIcon.svg?react"

export const AuthActions = () => {
  return (
    <NavLink
      to={`${RoutePath.auth}?mode=login`}
      className={styles.btn}
      aria-label="Войти в аккаунт"
    >
      <UserIcon aria-hidden className={styles.icon} />
      <span className={styles.label}>Войти</span>
    </NavLink>
  )
}
