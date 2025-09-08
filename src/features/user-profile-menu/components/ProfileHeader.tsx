import { Avatar } from "@shared/ui/Avatar"
import styles from "../styles/UserProfileMenu.module.scss"

type Props = {
  name: string
  email?: string
  photoUrl?: string
  initials: string
}

export function ProfileHeader({ name, email, photoUrl, initials }: Props) {
  return (
    <div className={styles.profileHeader} role="presentation">
      <Avatar src={photoUrl} initials={initials} size="lg" aria-hidden />
      <div className={styles.meta}>
        <span className={styles.name}>{name}</span>
        {email && <span className={styles.email}>{email}</span>}
      </div>
    </div>
  )
}
