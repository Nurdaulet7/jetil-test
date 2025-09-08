import { RoutePath } from "@shared/config/routeConfig/routePaths"

export const footerNav = {
  teachers: [{ label: "Стать учителем", to: RoutePath.becomeInstructor }],
  students: [
    { label: "Учителя", to: RoutePath.instructors },
    { label: "Курсы", to: RoutePath.courses },
    { label: "Вход", to: `${RoutePath.auth}?mode=login` },
    { label: "Регистрация", to: `${RoutePath.auth}?mode=register` },
  ],
} as const

export const footerContacts = {
  address: { label: "Алматы, просп. Абая, 151" },
  site: { label: "jetil.kz", href: "https://jetil.kz" },
  phone: { label: "+7 (700) 971 07 60", href: "tel:+77009710760" },
} as const

export const footerSocials = [
  { key: "tiktok", href: "https://tiktok.com", label: "TikTok" },
  { key: "youtube", href: "https://youtube.com", label: "YouTube" },
  { key: "instagram", href: "https://instagram.com", label: "Instagram" },
] as const

export const footerLegal = [
  { label: "Условия использования", to: RoutePath.terms },
  { label: "Политика конфиденциальности", to: RoutePath.privacy },
] as const
