import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { readSetting, writeSetting } from '../settings/storage'
import en from './locales/en.json'
import vi from './locales/vi.json'

export const LANGUAGES = ['vi', 'en'] as const
export type Language = (typeof LANGUAGES)[number]

const initial = readSetting<Language>('lang', LANGUAGES, 'vi')

void i18n.use(initReactI18next).init({
  resources: { vi: { translation: vi }, en: { translation: en } },
  lng: initial,
  fallbackLng: 'vi',
  interpolation: { escapeValue: false },
})

function syncDocument(lng: string) {
  document.documentElement.lang = lng
  document.title = i18n.t('app.name')
}

syncDocument(initial)
i18n.on('languageChanged', (lng) => {
  writeSetting('lang', lng)
  syncDocument(lng)
})

export default i18n
