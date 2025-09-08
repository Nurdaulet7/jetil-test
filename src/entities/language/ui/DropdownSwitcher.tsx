import { useId, useMemo } from "react"
import { Dropdown } from "@shared/ui/Dropdown"
import styles from "../styles/DropdownSwitcher.module.scss"
import GlobalIcon from "@shared/assets/icons/global.svg?react"

import { useLanguage } from "../model/useLanguage"
import { SUPPORTED, type Lang } from "../model/types"
import { LANG_META } from "../model/meta"

export function DropdownSwitcher() {
  const { lang, setLang } = useLanguage()
  const triggerId = useId()
  const { label } = LANG_META[lang]

  const triggerAria = useMemo(() => `Change language, current: ${label}`, [label])

  return (
    <Dropdown.Root variant="accent">
      <Dropdown.Trigger
        id={triggerId}
        className={styles.trigger}
        aria-label={triggerAria}
        withChevron={false}
        title={label}
      >
        <GlobalIcon className={styles.icon} aria-hidden />
        <span className={styles.srOnly}>{label}</span>
      </Dropdown.Trigger>

      <Dropdown.Menu side="bottom" align="end" aria-labelledby={triggerId}>
        <Dropdown.RadioGroup
          aria-label="Change language"
          value={lang}
          onValueChange={(v: string) => setLang(v as Lang)}
        >
          {SUPPORTED.map((code) => {
            const checked = code === lang
            const { Flag, name } = LANG_META[code]
            return (
              <Dropdown.RadioItem key={code} value={code}>
                <span className={styles.itemRow}>
                  <Flag className={styles.flagIcon} aria-hidden />
                  <span className={styles.text}>{name}</span>
                  {checked && <span className={styles.srOnly}> (selected)</span>}
                </span>
              </Dropdown.RadioItem>
            )
          })}
        </Dropdown.RadioGroup>
      </Dropdown.Menu>

      <span className="visually-hidden" aria-live="polite">
        Language set to {label}.
      </span>
    </Dropdown.Root>
  )
}
