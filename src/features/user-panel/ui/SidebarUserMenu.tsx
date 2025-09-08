import { useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { CollapsibleMenu } from "@shared/ui/collapsible-menu"
import { RoutePath } from "@shared/config/routeConfig/routePaths"
import styles from "../styles/SidebarUserMenu.module.scss"
import UserIcon from "@shared/assets/icons/userIcon.svg?react"
import SettingsIcon from "@shared/assets/icons/settings.svg?react"
import LogoutIcon from "@shared/assets/icons/logout.svg?react"
import { getInitials } from "@shared/lib/strings/getInitials"
import { Avatar } from "@shared/ui/Avatar"

type User = { firstName?: string; lastName?: string; email?: string; photoUrl?: string }

type Props = {
  isAuth: boolean
  user?: User
  onLogout?: () => void
  onAfterNavigate?: () => void // закрыть сайдбар после перехода
}

export function SidebarUserMenu({ isAuth, user, onLogout, onAfterNavigate }: Props) {
  const navigate = useNavigate()

  const name = useMemo(
    () => [user?.firstName, user?.lastName].filter(Boolean).join(" ") || "—",
    [user?.firstName, user?.lastName],
  )
  const initials = useMemo(
    () => getInitials(user?.firstName ?? "", user?.lastName ?? ""),
    [user?.firstName, user?.lastName],
  )

  const go = (to: string) => () => {
    navigate(to)
    onAfterNavigate?.()
  }

  if (!isAuth) {
    return (
      <div className={styles.guestBlock}>
        <button
          type="button"
          className={styles.loginBtn}
          onClick={go(`${RoutePath.auth}?mode=login`)}
        >
          Войти
        </button>
        <button
          type="button"
          className={styles.regBtn}
          onClick={go(`${RoutePath.auth}?mode=register`)}
        >
          Регистрация
        </button>
      </div>
    )
  }

  const avatarNode = (
    <Avatar
      src={user?.photoUrl}
      initials={initials}
      size="lg" // 64px, как раньше в сайдбарной “шапке”
      aria-hidden // декоративный, текст есть справа
    />
  )

  const titleNode = (
    <span className={styles.userTitle}>
      <span className={styles.name}>{name}</span>
      {user?.email && <span className={styles.email}>{user.email}</span>}
    </span>
  )

  return (
    <CollapsibleMenu.Section
      id="account"
      caret
      className={styles.accountSection}
      leftIcon={avatarNode}
      title={titleNode}
    >
      <CollapsibleMenu.Item
        className={styles.sectionItem}
        leftIcon={<UserIcon width={20} height={20} />}
        onClick={go(RoutePath.dashboardProfile)}
      >
        Профиль
      </CollapsibleMenu.Item>

      <CollapsibleMenu.Item
        className={styles.sectionItem}
        leftIcon={<SettingsIcon width={20} height={20} />}
        onClick={go(RoutePath.dashboardSettings ?? RoutePath.dashboardCourses)}
      >
        Настройки
      </CollapsibleMenu.Item>

      <CollapsibleMenu.Item
        as="button"
        className={styles.sectionItem}
        leftIcon={<LogoutIcon width={20} height={20} />}
        onClick={() => {
          onLogout?.()
          onAfterNavigate?.()
        }}
      >
        Выйти
      </CollapsibleMenu.Item>
    </CollapsibleMenu.Section>
  )
}

export default SidebarUserMenu
