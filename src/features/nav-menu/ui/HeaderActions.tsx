import { DropdownSwitcher } from "@entities/language"
import { AuthActions } from "@features/auth-actions/ui/AuthActions"
import { CartLink } from "@features/cart-link/ui/CartLink"
import { UserProfileMenu } from "@features/user-profile-menu/ui/UserProfileMenu"

type Props = {
  isAuth: boolean
  cartCount?: number
  onLogout?: () => void
  user?: { firstName?: string; lastName?: string; email?: string; photoUrl?: string }
}

export const HeaderActions = ({ isAuth, cartCount = 0, onLogout, user }: Props) => {
  return (
    <>
      <CartLink count={cartCount} />
      {isAuth ? (
        <UserProfileMenu
          firstName={user?.firstName}
          lastName={user?.lastName}
          email={user?.email}
          photoUrl={user?.photoUrl}
          onLogout={onLogout}
        />
      ) : (
        <>
          <AuthActions />
          <DropdownSwitcher />
        </>
      )}
    </>
  )
}
