import { Link } from "react-router-dom"
import styles from "../Logo.module.scss"
import LogoIcon from "@shared/assets/icons/logo.svg"

export const Logo = () => {
  return (
    <Link to="/" className={styles.logo} title="Home" aria-label="Home">
      <img src={LogoIcon} alt="Jetil School" className={styles.icon} width="130" decoding="async" />
    </Link>
  )
}
