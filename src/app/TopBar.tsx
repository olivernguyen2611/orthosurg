import { Monitor, Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { LANGUAGES, type Language } from '../lib/i18n'
import { THEMES, useSettings, type Theme } from '../lib/settings/SettingsContext'
import { Segmented } from './Segmented'

const THEME_ICON = { light: Sun, dark: Moon, system: Monitor } as const
const THEME_KEY = { light: 'settings.themeLight', dark: 'settings.themeDark', system: 'settings.themeSystem' } as const

export function TopBar() {
  const { t, i18n } = useTranslation()
  const { detail, setDetail, theme, setTheme } = useSettings()

  const next: Theme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]
  const ThemeIcon = THEME_ICON[theme]
  const lang = (LANGUAGES as readonly string[]).includes(i18n.language) ? (i18n.language as Language) : 'vi'

  return (
    <header className="sticky top-0 z-10 flex items-center gap-2 border-b border-slate-200 bg-white/90 px-3 pt-[env(safe-area-inset-top)] backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <span className="hidden text-lg font-semibold sm:block md:hidden">{t('app.name')}</span>
      <div className="ml-auto flex items-center gap-2 py-2">
        <Segmented
          label={t('settings.language')}
          value={lang}
          onChange={(l) => void i18n.changeLanguage(l)}
          options={[
            { value: 'vi', label: t('lang.vi'), title: t('lang.viFull') },
            { value: 'en', label: t('lang.en'), title: t('lang.enFull') },
          ]}
        />
        <Segmented
          label={t('settings.detail')}
          value={detail}
          onChange={setDetail}
          options={[
            { value: 'short', label: t('settings.detailShort') },
            { value: 'detail', label: t('settings.detailFull') },
          ]}
        />
        <button
          type="button"
          onClick={() => setTheme(next)}
          aria-label={t('settings.themeNext', { current: t(THEME_KEY[theme]), next: t(THEME_KEY[next]) })}
          title={t('settings.themeNext', { current: t(THEME_KEY[theme]), next: t(THEME_KEY[next]) })}
          className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg border border-slate-300 px-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ThemeIcon className="size-5" aria-hidden />
          <span className="hidden lg:inline">{t(THEME_KEY[theme])}</span>
        </button>
      </div>
    </header>
  )
}
