import { createContext, useContext } from "react"
import type { Theme, Variant } from "./types"

type Ctx = { theme: Theme; variant: Variant /*, size?: Size*/ }
export const DropdownCtx = createContext<Ctx>({ theme: "auto", variant: "primary" })
export const useDropdownCtx = () => useContext(DropdownCtx)
