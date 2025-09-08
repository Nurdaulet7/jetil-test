import { Outlet, Link } from "react-router-dom"
import styles from "../styles/AuthLayout.module.scss"
import { Logo } from "@shared/ui/Logo"
import HeroImg from "@shared/assets/illustrations/auth-hero.svg"

const AuthLayout = () => {
  return (
    <div className={styles.root}>
      <aside className={styles.aside} aria-label="Информация и приветствие">
        <section className={styles.asideInner} aria-labelledby="auth-welcome">
          <img src={HeroImg} alt="" aria-hidden className={styles.hero} />
          <h3 id="auth-welcome" className={styles.title}>
            Добро пожаловать в <br />
            <span className={styles.brand}>Jetil School</span>
          </h3>
          <p className={styles.subtitle}>
            Платформа, предназначенная для помощи организациям, преподавателям и слушателям:
            обучение, события, доступ к материалам и многое другое.
          </p>
        </section>
      </aside>

      <main className={styles.main}>
        <header className={styles.header}>
          <Logo />
          <Link to="/" className={styles.backLink}>
            Вернуться на главную
          </Link>
        </header>

        <section className={styles.panel} role="region" aria-label="Формы авторизации">
          <Outlet />
        </section>
      </main>
    </div>
  )
}

export { AuthLayout }
export default AuthLayout
