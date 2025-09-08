// SCSS modules
declare module "*.module.scss" {
  const classes: { [key: string]: string }
  export default classes
}

// SVG as React Component {
declare module "*.svg?react" {
  import * as React from "react"
  const ReactComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement>>
  export default ReactComponent
}

// Images
declare module "*.png"
declare module "*.jpg"
declare module "*.jpeg"
declare module "*.gif"
declare module "*.webp"
declare module "*.svg"

// Extend global window
interface Window {
  __APP_VERSION__?: string
}
