import { useLocation, useNavigate } from "react-router-dom"
import { Dropdown } from "@shared/ui/Dropdown"
import type { NavItem } from "../model/menu.config"
import styles from "../styles/NavMenu.module.scss"
import { isPathActive } from "@features/nav-menu/lib/pathMatch" // ← общий util

type Props = { item: NavItem }

export const NavDropdown = ({ item }: Props) => {
  const loc = useLocation()
  const navigate = useNavigate()

  const sectionActive =
    (item.children ?? []).some((c) => isPathActive(loc.pathname, c.to, c.match ?? "prefix")) ||
    isPathActive(loc.pathname, item.to, "prefix")

  const align = item.align ?? "start"

  return (
    <Dropdown.Root variant="primary">
      <Dropdown.Trigger
        active={sectionActive}
        aria-current={sectionActive ? "true" : undefined}
        aria-haspopup="menu"
      >
        {item.label}
      </Dropdown.Trigger>

      <Dropdown.Menu side="bottom" align={align} className={styles.dropdown}>
        {(item.children ?? []).map((child) => {
          const active = isPathActive(loc.pathname, child.to, child.match ?? "prefix")
          return (
            <Dropdown.Item
              key={child.id}
              active={active}
              onSelect={() => child.to && navigate(child.to)}
            >
              {child.label}
            </Dropdown.Item>
          )
        })}
      </Dropdown.Menu>
    </Dropdown.Root>
  )
}
