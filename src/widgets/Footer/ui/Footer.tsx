import { Link } from "react-router-dom"
import clsx from "clsx"
import { Logo } from "@shared/ui/Logo"
import styles from "../styles/Footer.module.scss"
import GlobeIcon from "@shared/assets/icons/global.svg?react"
import { RoutePath } from "@shared/config/routeConfig/routePaths"
import InstagramIcon from "@shared/assets/icons/instagram.svg?react"
import TikTokIcon from "@shared/assets/icons/tikTok.svg?react"
import YouTubeIcon from "@shared/assets/icons/youTube.svg?react"
import LocationIcon from "@shared/assets/icons/location.svg?react"
import PhoneIcon from "@shared/assets/icons/phone.svg?react"

export const Footer = () => {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.topWrap}>
        <div className={clsx("container", styles.top)}>
          <div className={styles.brand}>
            <Logo />
          </div>

          <nav className={styles.col} aria-label="Для преподавателей">
            <h3 className={styles.title}>Для преподавателей</h3>
            <ul className={styles.list}>
              <li>
                <Link to={RoutePath.becomeInstructor} className={styles.link}>
                  Стать учителем
                </Link>
              </li>
            </ul>
          </nav>

          <nav className={styles.col} aria-label="Для студентов">
            <h3 className={styles.title}>Для студентов</h3>
            <ul className={styles.list}>
              <li>
                <Link to={RoutePath.instructors} className={styles.link}>
                  Учителя
                </Link>
              </li>
              <li>
                <Link to={RoutePath.courses} className={styles.link}>
                  Курсы
                </Link>
              </li>
              <li>
                <Link to={`${RoutePath.auth}?mode=login`} className={styles.link}>
                  Вход
                </Link>
              </li>
              <li>
                <Link to={`${RoutePath.auth}?mode=register`} className={styles.link}>
                  Регистрация
                </Link>
              </li>
            </ul>
          </nav>

          <section className={styles.col} aria-label="Контактная информация">
            <h3 className={styles.title}>Контактная информация</h3>
            <ul className={styles.contacts}>
              <li className={styles.contactItem}>
                <span className={styles.icon}>
                  <LocationIcon />
                </span>
                <span>Алматы, просп. Абая, 151</span>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.icon}>
                  <GlobeIcon />
                </span>
                <a
                  href="https://jetil.kz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  jetil.kz
                </a>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.icon}>
                  <PhoneIcon />
                </span>
                <a href="tel:+77009710760" className={styles.link}>
                  +7 (700) 971 07 60
                </a>
              </li>
            </ul>
          </section>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={clsx("container", styles.bottomInner)}>
          <div className={styles.copy}>Jetil School — Все права защищены.</div>

          <div className={styles.socials} aria-label="Социальные сети">
            <a
              className={styles.socialLink}
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
            >
              <TikTokIcon />
            </a>
            <a
              className={styles.socialLink}
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <YouTubeIcon />
            </a>
            <a
              className={styles.socialLink}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
          </div>

          <nav className={styles.legal} aria-label="Правовые документы">
            <Link to={RoutePath.terms} className={styles.legalLink}>
              Условия использования
            </Link>
            <span className={styles.sep} aria-hidden>
              •
            </span>
            <Link to={RoutePath.privacy} className={styles.legalLink}>
              Политика конфиденциальности
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}

export default Footer
