import { useMemo, useCallback, useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import { CollapsibleMenu } from "@shared/ui/collapsible-menu"
import { navMenu } from "@features/nav-menu/model/menu.config"
import { selectNavForUser } from "@features/nav-menu/model/selectors"
import { useMobileNav } from "../model/context"
import { isPathActive } from "@features/nav-menu/lib/pathMatch"
import { LanguageSection } from "@entities/language/ui/LanguageSection"
import { SidebarUserMenu } from "@features/user-panel/ui/SidebarUserMenu"

type User = { firstName?: string; lastName?: string; email?: string; photoUrl?: string }
type Props = { isAuth: boolean; user?: User; "aria-label"?: string }

export default function MobileNavContent({
  isAuth,
  user,
  "aria-label": ariaLabel = "Мобильная навигация",
}: Props) {
  const { isOpen, close } = useMobileNav() // ⬅️ добавили isOpen
  const { pathname } = useLocation()

  const menu = useMemo(() => selectNavForUser(navMenu, { isAuth }), [isAuth])

  const computedOpenIds = useMemo(() => {
    const ids: string[] = []
    for (const item of menu) {
      if (!item.children?.length) continue
      const hasActiveChild = item.children.some((c) =>
        isPathActive(pathname, c.to, c.match ?? "prefix"),
      )
      if (hasActiveChild) ids.push(item.id)
    }
    return ids
  }, [menu, pathname])

  const [openIds, setOpenIds] = useState<string[]>(computedOpenIds)

  // авто-обновление при смене активного пути (как было)
  useEffect(() => setOpenIds(computedOpenIds), [computedOpenIds])

  // ⬅️ ГЛАВНОЕ: при закрытии сайдбара — закрыть все секции
  useEffect(() => {
    if (!isOpen) setOpenIds([])
  }, [isOpen])

  const handleSelect = useCallback(() => close(), [close])

  return (
    <CollapsibleMenu.Root
      as="nav"
      aria-label={ariaLabel}
      variant="accent"
      mode="single"
      context="sidebar"
      openIds={openIds}
      onOpenChange={setOpenIds}
    >
      <SidebarUserMenu
        isAuth={isAuth}
        user={user}
        onLogout={() => {
          /* TODO: logout */
        }}
        onAfterNavigate={handleSelect}
      />

      {menu.map((item) => {
        const hasActiveChild = !!item.children?.some((c) =>
          isPathActive(pathname, c.to, c.match ?? "prefix"),
        )
        return item.children?.length ? (
          <CollapsibleMenu.Section
            key={item.id}
            id={item.id}
            title={item.label}
            caret
            active={hasActiveChild}
          >
            {item.children.map((child) =>
              child.to ? (
                <CollapsibleMenu.Item
                  key={child.id}
                  to={child.to}
                  onClick={handleSelect}
                  active={isPathActive(pathname, child.to, child.match ?? "prefix")}
                  end={child.match === "exact"}
                >
                  {child.label}
                </CollapsibleMenu.Item>
              ) : null,
            )}
          </CollapsibleMenu.Section>
        ) : item.to ? (
          <CollapsibleMenu.Item
            key={item.id}
            to={item.to}
            onClick={handleSelect}
            active={isPathActive(pathname, item.to, item.match ?? "prefix")}
            end={item.match === "exact"}
          >
            {item.label}
          </CollapsibleMenu.Item>
        ) : null
      })}

      <LanguageSection />
    </CollapsibleMenu.Root>
  )
}
