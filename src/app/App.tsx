// import { Suspense } from "react"

import { AppRoutes } from "./providers/router/AppRoutes"

export const App = () => {
  return (
    <>
      {/* <Suspense fallback={<Loader />}> */}
      {/* <ScrollToTop /> */}
      <AppRoutes />
      {/* </Suspense> */}

      {/* <Toaster position="bottom-right" /> */}
    </>
  )
}
