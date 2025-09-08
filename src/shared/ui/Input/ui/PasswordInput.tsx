import { useState } from "react"
import type { InputProps } from "../types"
import { Input } from "./Input"
import EyeIcon from "@shared/assets/icons/eye-line.svg?react"
import EyeOffIcon from "@shared/assets/icons/eye-off-line.svg?react"

export const PasswordInput = ({
  label = "Password",
  showAsterisk = true,
  required = false,
  ...rest
}: Omit<InputProps, "type" | "iconRight" | "onIconRightClick">) => {
  const [visible, setVisible] = useState(false)

  const toggleVisibility = () => setVisible((prev) => !prev)

  return (
    <Input
      type={visible ? "text" : "password"}
      label={label}
      showAsterisk={showAsterisk}
      required={required}
      iconRight={visible ? <EyeIcon width={18} /> : <EyeOffIcon width={18} />}
      onIconRightClick={toggleVisibility}
      {...rest}
    />
  )
}
