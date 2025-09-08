import { useEffect, useMemo, useRef, useCallback, Fragment } from "react"
import clsx from "clsx"
import styles from "../styles/InlineSwitcher.module.scss"
import CheckIcon from "@shared/assets/icons/check.svg?react"

import { useLanguage } from "../model/useLanguage"
import { SUPPORTED, type Lang } from "../model/types"
import { LANG_META } from "../model/meta"

export function InlineSwitcher() {
  const { lang, setLang } = useLanguage()

  const items = SUPPORTED
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([])

  const closeNearestCollapsible = useCallback((fromEl: HTMLElement | null) => {
    if (!fromEl || typeof document === "undefined") return
    const panel = fromEl.closest<HTMLElement>('[role="group"][id]')
    if (!panel) return
    const id = panel.id
    const btn = document.querySelector<HTMLButtonElement>(`[aria-controls="${id}"]`)
    btn?.click()
  }, [])

  const setBtnRef = useCallback(
    (i: number): React.RefCallback<HTMLButtonElement> =>
      (el) => {
        btnRefs.current[i] = el
      },
    [],
  )

  useEffect(() => {
    btnRefs.current = btnRefs.current.slice(0, items.length)
  }, [items.length])

  const activeIndex = useMemo(
    () =>
      Math.max(
        0,
        items.findIndex((x) => x === lang),
      ),
    [items, lang],
  )

  const focusIndex = useCallback(
    (idx: number) => {
      const next = (idx + items.length) % items.length
      btnRefs.current[next]?.focus()
    },
    [items.length],
  )

  const getFocusedIndex = useCallback(() => {
    const el = (
      typeof document !== "undefined" ? (document.activeElement as HTMLElement | null) : null
    ) as HTMLButtonElement | null
    const idx = btnRefs.current.findIndex((b) => b === el)
    return idx >= 0 ? idx : activeIndex
  }, [activeIndex])

  const onKeyDownCapture = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      const idx = getFocusedIndex()

      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault()
        e.stopPropagation()
        focusIndex(idx - 1)
        return
      }
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault()
        e.stopPropagation()
        focusIndex(idx + 1)
        return
      }
      if (e.key === "Home") {
        e.preventDefault()
        e.stopPropagation()
        focusIndex(0)
        return
      }
      if (e.key === "End") {
        e.preventDefault()
        e.stopPropagation()
        focusIndex(items.length - 1)
        return
      }
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault()
        e.stopPropagation()
        const next = items[idx] as Lang
        setLang(next)
        closeNearestCollapsible(e.currentTarget as unknown as HTMLElement)
        return
      }
    },
    [getFocusedIndex, focusIndex, items, setLang],
  )

  const onGroupFocus = useCallback(
    (e: React.FocusEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) {
        ;(btnRefs.current[activeIndex] ?? btnRefs.current[0])?.focus()
      }
    },
    [activeIndex],
  )

  return (
    <div
      role="radiogroup"
      aria-label="Language"
      onKeyDownCapture={onKeyDownCapture}
      onFocus={onGroupFocus}
    >
      {items.map((code, index) => {
        const active = code === lang
        return (
          <Fragment key={code}>
            <button
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              ref={setBtnRef(index)}
              onClick={(e) => {
                setLang(code as Lang)
                closeNearestCollapsible(e.currentTarget)
              }}
              className={clsx(styles.item, active && styles.active)}
            >
              <span className={styles.row}>
                <span className={styles.text}>{LANG_META[code].name}</span>
              </span>
              {active && <CheckIcon className={styles.icon} aria-hidden />}
            </button>
          </Fragment>
        )
      })}

      <span className="visually-hidden" aria-live="polite">
        Language set to {LANG_META[lang].label}.
      </span>
    </div>
  )
}
