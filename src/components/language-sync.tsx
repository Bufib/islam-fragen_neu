import { useEffect } from 'react'
import { I18nManager } from 'react-native'

import i18n from '@/i18n'
import { useLanguageStore } from '@/store/language-store'

export function LanguageSync() {
  const language = useLanguageStore((state) => state.language)
  const hasHydrated = useLanguageStore(
    (state) => state.hasHydrated
  )

  useEffect(() => {
    if (!hasHydrated || !language) {
      return
    }

    void i18n.changeLanguage(language)

    const shouldUseRTL = language === 'ar'

    I18nManager.allowRTL(true)

    if (I18nManager.isRTL !== shouldUseRTL) {
      I18nManager.forceRTL(shouldUseRTL)
    }
  }, [hasHydrated, language])

  return null
}