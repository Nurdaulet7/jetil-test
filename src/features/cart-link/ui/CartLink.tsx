import clsx from "clsx"
import { NavLink } from "react-router-dom"
import { RoutePath } from "@shared/config/routeConfig/routePaths"
import styles from "../styles/CartLink.module.scss"
import CartIcon from "@shared/assets/icons/cart.svg?react"

type Props = { count?: number; className?: string }

export const CartLink = ({ count = 0, className }: Props) => {
  return (
    <NavLink
      to={RoutePath.cart}
      aria-label="Cart"
      className={({ isActive }) => clsx(styles.cart, isActive && styles.active, className)}
    >
      <CartIcon className={styles.icon} aria-hidden />

      {count > 0 && (
        <span className={styles.badge} aria-label={`${count} items in cart`}>
          {count}
        </span>
      )}
    </NavLink>
  )
}
