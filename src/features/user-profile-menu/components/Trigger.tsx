import { Dropdown } from "@shared/ui/Dropdown"
import { Avatar } from "@shared/ui/Avatar"
import styles from "../styles/UserProfileMenu.module.scss"

type Props = {
  name: string
  photoUrl?: string
  initials: string
}

export function Trigger({ name, photoUrl, initials }: Props) {
  return (
    <Dropdown.Trigger
      className={styles.trigger}
      aria-label={`User menu for ${name}`}
      withChevron={false}
      title={name}
    >
      <Avatar src={photoUrl} initials={initials} size="sm" aria-hidden />
    </Dropdown.Trigger>
  )
}
