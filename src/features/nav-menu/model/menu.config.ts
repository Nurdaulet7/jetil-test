// src/features/nav-menu/model/menu.config.ts
import { RoutePath } from "@shared/config/routeConfig/routePaths"

export type NavItem = {
  id: string
  label: string
  to?: string
  align?: "start" | "center" | "end"
  authOnly?: boolean
  match?: "exact" | "prefix"
  children?: NavItem[]
}

export const navMenu: NavItem[] = [
  { id: "courses", label: "Курсы", to: RoutePath.courses },
  { id: "instructors", label: "Преподаватели", to: RoutePath.instructors },
  {
    id: "dashboard",
    label: "Панель управления",
    to: RoutePath.dashboard,
    align: "start",
    authOnly: true,
    children: [
      {
        id: "dashboard-home",
        label: "Панель управления студента",
        to: RoutePath.dashboard,
        match: "exact",
      },
      { id: "profile", label: "Мой профиль", to: RoutePath.dashboardProfile },
      { id: "my-courses", label: "Мои курсы", to: RoutePath.dashboardCourses },
      { id: "certificates", label: "Мои сертификаты", to: RoutePath.dashboardCertificates },
      { id: "wishlist", label: "Список желаний", to: RoutePath.dashboardWishlist },
    ],
  },
  {
    id: "about",
    label: "О нас",
    to: RoutePath.about,
    align: "start",
    children: [
      { id: "contact", label: "Связаться с нами", to: RoutePath.contact },
      { id: "become-teach", label: "Стать преподавателем", to: RoutePath.becomeInstructor },
      { id: "terms", label: "Условия использования", to: RoutePath.terms },
      { id: "privacy", label: "Политика конфиденциальности", to: RoutePath.privacy },
      { id: "offer", label: "Публичная оферта", to: RoutePath.publicOffer },
      { id: "payments", label: "Информация об оплате", to: RoutePath.payments },
    ],
  },
]
