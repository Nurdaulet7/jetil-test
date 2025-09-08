import { Outlet } from "react-router-dom"
import styles from "../styles/MainLayout.module.scss"
import { Header } from "@widgets/Header"
import MobileNavProvider from "@features/mobile-nav/model/MobileNavProvider"
import { Footer } from "@widgets/Footer"

export const MainLayout = () => {
  return (
    <MobileNavProvider>
      <div className={styles.layout}>
        <Header />
        <main className={styles.content}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </MobileNavProvider>
  )
}
