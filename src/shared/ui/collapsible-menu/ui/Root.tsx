import clsx from "clsx"
import { CollapsibleMenuCtx } from "../model/context"
import { useControllableList } from "../model/useControllable"
import type { RootProps } from "../model/types"
import styles from "../styles/CollapsibleMenu.module.scss"

export function Root({
  as = "nav",
  mode = "multi",
  variant = "accent",
  context = "default",
  defaultOpenIds = [],
  openIds,
  onOpenChange,
  className,
  children,
  ...rest
}: RootProps) {
  const [ids, setIds] = useControllableList(openIds, onOpenChange, defaultOpenIds)

  const setOpen = (id: string, open: boolean) => {
    if (open) setIds(mode === "single" ? [id] : Array.from(new Set([...ids, id])))
    else setIds(ids.filter((x) => x !== id))
  }

  const Tag: "nav" | "div" = as
  return (
    <CollapsibleMenuCtx.Provider value={{ mode, openIds: ids, setOpen, isInsideNav: as === "nav" }}>
      <Tag
        className={clsx(styles.root, className)}
        data-variant={variant}
        data-context={context}
        {...rest}
      >
        <ul className={styles.list} role={as === "nav" ? "list" : undefined}>
          {children}
        </ul>
      </Tag>
    </CollapsibleMenuCtx.Provider>
  )
}
