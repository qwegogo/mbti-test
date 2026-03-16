import { createI18n } from 'vue-i18n'
import en from './en.json'
import zhCN from './zh-CN.json'
import zhTW from './zh-TW.json'
import ja from './ja.json'

const messages = {
  'en': en,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  'ja': ja,
}

const savedLocale = localStorage.getItem('locale')
const browserLocale = navigator.language || 'en'
const defaultLocale = savedLocale || 
  (['en', 'zh-CN', 'zh-TW', 'ja'].includes(browserLocale) ? browserLocale : 'en')

const i18n = createI18n({
  legacy: false,
  locale: defaultLocale,
  fallbackLocale: 'en',
  messages,
})

export default i18n

export const availableLocales = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'zh-CN', name: 'Simplified Chinese', nativeName: '简体中文' },
  { code: 'zh-TW', name: 'Traditional Chinese', nativeName: '繁體中文' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
]

export function setLocale(locale) {
  i18n.global.locale.value = locale
  localStorage.setItem('locale', locale)
  document.documentElement.lang = locale
  updateDocumentTitle()
}

export function updateDocumentTitle() {
  const t = i18n.global.t
  document.title = t('seo.title')
}

export function getLocale() {
  return i18n.global.locale.value
}