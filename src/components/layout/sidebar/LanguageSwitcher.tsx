'use client'

import { MdTranslate } from 'react-icons/md'
import { useI18n } from '@/context/LocaleContext'
import { Locale } from '@/types/enums/Locale'

/** Toggles between the two locales; the label shows the language you will switch TO. */
function LanguageSwitcher() {
  const { locale, dict, setLocale } = useI18n()
  const target = locale === Locale.Fa ? Locale.En : Locale.Fa

  return (
    <button
      type='button'
      onClick={() => setLocale(target)}
      aria-label={`${dict.common.language}: ${dict.languages[target]}`}
      className='flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface px-4 text-sm text-text-primary transition-colors hover:bg-primary-light'
    >
      <MdTranslate className='text-primary' />
      <span>{dict.languages[target]}</span>
    </button>
  )
}

export default LanguageSwitcher