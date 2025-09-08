import { useId } from "react"
import type { InputProps } from "../types"
import { Input } from "./Input"
import ClearIcon from "@shared/assets/icons/close.svg?react"
import SearchIcon from "@shared/assets/icons/search.svg?react"

interface SearchInputProps
  extends Omit<InputProps, "type" | "iconLeft" | "iconRight" | "onIconRightClick"> {
  onClear?: () => void
  onSearch?: (value: string) => void
}

export const SearchInput = ({
  label,
  placeholder = "Search",
  value = "",
  onChange,
  onSearch,
  onClear,
  ...rest
}: SearchInputProps) => {
  const id = useId()

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && typeof onSearch === "function") {
      onSearch(String(value))
    }
  }

  const showClear = Boolean(value) && typeof onClear === "function"

  return (
    <Input
      id={id}
      type="search"
      label={label}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      iconLeft={<SearchIcon />}
      iconRight={showClear ? <ClearIcon width={10} /> : undefined}
      onIconRightClick={showClear ? onClear : undefined}
      aria-label={label}
      onKeyDown={handleKeyDown}
      {...rest}
    />
  )
}
