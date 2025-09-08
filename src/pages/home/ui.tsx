import { useDispatch, useSelector } from "react-redux"
import { toggleTheme } from "@entities/theme/model/themeSlice"
import type { RootState } from "@app/providers/store/store"
import styles from "./HomePage.module.scss"
import Logo from "@shared/assets/icons/star-yellow.svg?react"
// import familyImg from "@shared/assets/images/family.png"
import { Button } from "@shared/ui/Button"

export const HomePage = () => {
  const dispatch = useDispatch()
  const theme = useSelector((state: RootState) => state.theme.current)
  return (
    <div className={`${styles.mainPage} container`}>
      <h1>Home Page</h1>
      <p>Current theme: {theme}</p>
      <Button visualStyle="primary" onClick={() => dispatch(toggleTheme())}>
        <span>Click</span>
        <Logo className={styles.icon} />
      </Button>
    </div>
  )
}
