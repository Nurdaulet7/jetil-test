import { createRoot } from "react-dom/client"
import { App } from "./App"
import { withProviders } from "./providers/withProviders"
import { StrictMode } from "react"
import "@shared/styles/index.scss"

const Root = withProviders(App)

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
