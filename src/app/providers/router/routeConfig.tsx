import type { RouteObject } from "react-router-dom"
import { Navigate } from "react-router-dom"
import { RoutePath } from "@shared/config/routeConfig/routePaths"

import { MainLayout } from "@widgets/Layout/MainLayout"
import { AuthLayout } from "@widgets/Layout/AuthLayout"

import { HomePage } from "@pages/home/ui"
import { UiKitPage } from "@pages/uikit/UIKitPage"
import { NotFoundPage } from "@pages/not-found/ui"
import { ProtectedRoute } from "@shared/config/routeConfig/ProtectedRoute"

import { LoginPage } from "@pages/auth/login"
import { RegisterPage } from "@pages/auth/register"
import { ForgotPage } from "@pages/auth/forgot"

import { Stub } from "./Stub"

export const buildRouteConfig = (isAuth: boolean): RouteObject[] => [
  {
    path: RoutePath.home,
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: RoutePath.courses, element: Stub("Курсы (stub)") },
      { path: RoutePath.instructors, element: Stub("Преподаватели (stub)") },
      { path: RoutePath.about, element: Stub("О нас (stub)") },
      { path: RoutePath.contact, element: Stub("Связаться с нами (stub)") },
      { path: RoutePath.becomeInstructor, element: Stub("Стать преподавателем (stub)") },
      { path: RoutePath.terms, element: Stub("Условия использования (stub)") },
      { path: RoutePath.privacy, element: Stub("Политика конфиденциальности (stub)") },
      { path: RoutePath.publicOffer, element: Stub("Публичная оферта (stub)") },
      { path: RoutePath.payments, element: Stub("Информация об оплате (stub)") },
      { path: RoutePath.uikit, element: <UiKitPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },

  {
    path: RoutePath.auth,
    element: isAuth ? <Navigate to={RoutePath.dashboard} replace /> : <AuthLayout />,
    children: [
      { index: true, element: <LoginPage /> },
      { path: RoutePath.authLogin, element: <LoginPage /> },
      { path: RoutePath.authRegister, element: <RegisterPage /> },
      { path: RoutePath.authForgot, element: <ForgotPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
  {
    element: (
      <ProtectedRoute isAuth={isAuth}>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: RoutePath.dashboard, element: Stub("Панель управления студента (stub)") },
      { path: RoutePath.dashboardProfile, element: Stub("Мой профиль (stub)") },
      { path: RoutePath.dashboardCourses, element: Stub("Мои курсы (stub)") },
      { path: RoutePath.dashboardCertificates, element: Stub("Мои сертификаты (stub)") },
      { path: RoutePath.dashboardWishlist, element: Stub("Список желаний (stub)") },
      { path: RoutePath.cart, element: Stub("Cart (stub)") },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]
