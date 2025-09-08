import type React from "react"
import StoreProvider from "./store/StoreProvider"
import RouterProvider from "./router/AppRouter"

export const withProviders = (Component: React.ComponentType) => () => {
  return (
    <StoreProvider>
      <RouterProvider>
        <Component />
      </RouterProvider>
    </StoreProvider>
  )
}
