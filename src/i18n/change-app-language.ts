import { reloadAppAsync } from 'expo'
import { I18nManager, Platform } from 'react-native'

import i18n from '.'

import { useLanguageStore } from '@/store/language-store'
import type { AppLanguage } from '@/utils/types'

export async function changeAppLanguage(
  language: AppLanguage
): Promise<void> {
  const shouldUseRTL = language === 'ar'
  const directionMustChange =
    Platform.OS !== 'web' &&
    I18nManager.isRTL !== shouldUseRTL

  await i18n.changeLanguage(language)

  useLanguageStore.getState().setLanguage(language)

  if (Platform.OS !== 'web') {
    I18nManager.allowRTL(true)
    I18nManager.forceRTL(shouldUseRTL)
  }

  if (directionMustChange) {
    try {
      await reloadAppAsync('language-direction-change')
    } catch (error) {
      console.error(
        'Failed to reload the app after changing the language direction:',
        error
      )

      throw error
    }
  }
}