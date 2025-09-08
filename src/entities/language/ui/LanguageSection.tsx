import GlobalIcon from "@shared/assets/icons/global.svg?react"
import { CollapsibleMenu } from "@shared/ui/collapsible-menu"
import { useLanguage } from "../model/useLanguage"
import { LANG_META } from "../model/meta"
import { InlineSwitcher } from "./InlineSwitcher"

export function LanguageSection() {
  const { lang } = useLanguage()
  return (
    <CollapsibleMenu.Section
      id="lang"
      title="Язык"
      caret={false}
      rightAddon={
        <>
          <span style={{ opacity: 0.9 }}>{LANG_META[lang].name}</span>
          <GlobalIcon style={{ inlineSize: 16, blockSize: 16 }} aria-hidden />
        </>
      }
    >
      <InlineSwitcher />
    </CollapsibleMenu.Section>
  )
}
