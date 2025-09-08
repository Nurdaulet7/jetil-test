import { useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { Dropdown } from "@shared/ui/Dropdown"
import { CollapsibleMenu } from "@shared/ui/collapsible-menu"
import { RoutePath } from "@shared/config/routeConfig/routePaths"
import styles from "../styles/UserProfileMenu.module.scss"
import { getInitials } from "@shared/lib/strings/getInitials"
import { Trigger } from "../components/Trigger"
import { ProfileHeader } from "../components/ProfileHeader"
import { LanguageSection } from "@entities/language/ui/LanguageSection"

type Props = {
  firstName?: string
  lastName?: string
  email?: string
  photoUrl?: string
  onLogout?: () => void
}

export const UserProfileMenu = ({
  firstName = "Name",
  lastName = "Surname",
  email,
  photoUrl,
  onLogout,
}: Props) => {
  const navigate = useNavigate()
  const name = [firstName, lastName].filter(Boolean).join(" ")
  const initials = useMemo(() => getInitials(firstName, lastName), [firstName, lastName])

  return (
    <Dropdown.Root variant="accent">
      <Trigger name={name} photoUrl={photoUrl} initials={initials} />

      <Dropdown.Menu side="bottom" align="end" className={styles.menu}>
        <ProfileHeader name={name} email={email} photoUrl={photoUrl} initials={initials} />

        <Dropdown.Separator />

        <Dropdown.Item onSelect={() => navigate(RoutePath.dashboardProfile)}>Профиль</Dropdown.Item>
        <Dropdown.Item onSelect={() => navigate(RoutePath.dashboardCourses)}>
          Мои курсы
        </Dropdown.Item>

        <Dropdown.Separator />

        <CollapsibleMenu.Root as="div" variant="accent" className={styles.cm}>
          <LanguageSection />
        </CollapsibleMenu.Root>

        <Dropdown.Item onSelect={() => navigate(RoutePath.dashboardCourses)}>
          Настройки
        </Dropdown.Item>
        <Dropdown.Separator />

        <Dropdown.Item onSelect={onLogout}>Выйти</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Root>
  )
}
