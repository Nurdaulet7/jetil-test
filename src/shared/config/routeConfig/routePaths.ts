export const RoutePath = {
  home: "/",
  auth: "/auth",
  authLogin: "/auth/login",
  authRegister: "/auth/register",
  authForgot: "/auth/forgot",

  courses: "/courses",
  instructors: "/instructors",

  about: "/about",
  contact: "/contact",
  becomeInstructor: "/become-instructor",
  terms: "/terms",
  privacy: "/privacy",
  publicOffer: "/offer",
  payments: "/payments",

  dashboard: "/dashboard",
  dashboardProfile: "/dashboard/profile",
  dashboardCourses: "/dashboard/courses",
  dashboardSettings: "/dashboard/settings",
  dashboardCertificates: "/dashboard/certificates",
  dashboardWishlist: "/dashboard/wishlist",

  uikit: "/uikit",
  cart: "/cart",
} as const

export type RouteKey = keyof typeof RoutePath
