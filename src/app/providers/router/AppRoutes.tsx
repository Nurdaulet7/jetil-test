import { useRoutes } from "react-router-dom"
import { buildRouteConfig } from "./routeConfig"

const isAuth = false // TODO: заменить на стор
export const AppRoutes = () => useRoutes(buildRouteConfig(isAuth))
