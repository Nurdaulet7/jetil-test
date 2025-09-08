import { Navigate, useLocation } from "react-router-dom"
import { RoutePath } from "@shared/config/routeConfig/routePaths"
import type { JSX } from "react"

export function ProtectedRoute({ isAuth, children }: { isAuth: boolean; children: JSX.Element }) {
  const loc = useLocation()
  if (isAuth) return children
  return <Navigate to={RoutePath.auth} replace state={{ from: loc }} />
}
