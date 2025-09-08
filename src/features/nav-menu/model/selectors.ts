import type { NavItem } from "./menu.config"

export function selectNavForUser(menu: NavItem[], opts: { isAuth: boolean }): NavItem[] {
  const { isAuth } = opts
  const walk = (items: NavItem[]): NavItem[] =>
    items
      .filter((it) => (it.authOnly ? isAuth : true))
      .map((it) => (it.children?.length ? { ...it, children: walk(it.children) } : it))
      .filter((it) => !(it.children && it.children.length === 0))

  return walk(menu)
}
