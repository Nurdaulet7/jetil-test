import { useEffect, useSyncExternalStore } from "react"
import { SUPPORTED, type Lang } from "./types"

/** --- Singleton store (module-scoped) --- */
let currentLang: Lang = detectInitial()
const listeners = new Set<() => void>()

function detectInitial(): Lang {
  try {
    const ls = (typeof localStorage !== "undefined" ? localStorage.getItem("lang") : "") || ""
    const lsLang = ls.toLowerCase()
    if ((SUPPORTED as readonly string[]).includes(lsLang)) return lsLang as Lang
  } catch {
    /* noop */
  }
  const html =
    typeof document !== "undefined" ? (document.documentElement.lang || "").toLowerCase() : ""
  if ((SUPPORTED as readonly string[]).includes(html)) return html as Lang
  return "ru"
}

function getSnapshot(): Lang {
  return currentLang
}
function getServerSnapshot(): Lang {
  return "ru"
}
function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function setLanguage(next: Lang) {
  if (currentLang === next) return
  currentLang = next
  try {
    localStorage.setItem("lang", next)
  } catch {
    /* noop */
  }
  if (typeof document !== "undefined") {
    document.documentElement.lang = next
  }
  // TODO: i18n.changeLanguage(next)
  listeners.forEach((fn) => fn())
}

// sync across tabs
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === "lang") {
      const val = (e.newValue || "").toLowerCase()
      if ((SUPPORTED as readonly string[]).includes(val) && val !== currentLang) {
        currentLang = val as Lang
        if (typeof document !== "undefined") document.documentElement.lang = currentLang
        listeners.forEach((fn) => fn())
      }
    }
  })
}

/** Hook API */
export function useLanguage() {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  // одноразовый эффект для расстановки html[lang] при маунте (SSR/CSR гидрация)
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang
    }
  }, [lang])

  return {
    lang,
    setLang: (next: Lang) => setLanguage(next),
  } as const
}
