import clsx from "clsx"
import { Logo } from "@shared/ui/Logo"
import styles from "../styles/Header.module.scss"
import { NavMenu } from "@features/nav-menu/ui/NavMenu"
import { HeaderActions } from "@features/nav-menu/ui/HeaderActions"
import { BurgerButton } from "@features/mobile-nav/ui/BurgerButton"
import MobileSidebar from "@features/mobile-nav/ui/MobileSidebar"

export const Header = () => {
  const isAuth = false
  const user = {
    firstName: "Nurdaulet",
    lastName: "Bagdauletov",
    email: "example@gmail.com",
    photoUrl: "https://img-c.udemycdn.com/user/75x75/196533052_41ee.jpg",
  }

  return (
    <header className={styles.header} role="banner">
      <div className={clsx("container", styles.inner)}>
        <BurgerButton />
        <Logo />
        <NavMenu isAuth={isAuth} />
        <div className={styles.actions}>
          <HeaderActions
            isAuth={isAuth}
            cartCount={2}
            user={user}
            onLogout={() => {
              /* TODO */
            }}
          />
        </div>
      </div>
      <MobileSidebar isAuth={isAuth} user={user} />
    </header>
  )
}
