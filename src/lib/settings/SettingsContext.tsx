import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { readSetting, writeSetting } from './storage'

export const DETAIL_LEVELS = ['short', 'detail'] as const
export type DetailLevel = (typeof DETAIL_LEVELS)[number]

export const THEMES = ['light', 'dark', 'system'] as const
export type Theme = (typeof THEMES)[number]

type Settings = {
  detail: DetailLevel
  setDetail: (d: DetailLevel) => void
  theme: Theme
  setTheme: (t: Theme) => void
}

const SettingsContext = createContext<Settings | null>(null)

const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)')

function applyTheme(theme: Theme) {
  const dark = theme === 'dark' || (theme === 'system' && darkQuery().matches)
  document.documentElement.classList.toggle('dark', dark)
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [detail, setDetail] = useState<DetailLevel>(() => readSetting('detail', DETAIL_LEVELS, 'short'))
  const [theme, setTheme] = useState<Theme>(() => readSetting('theme', THEMES, 'system'))

  useEffect(() => writeSetting('detail', detail), [detail])

  useEffect(() => {
    writeSetting('theme', theme)
    applyTheme(theme)
    if (theme !== 'system') return
    const mq = darkQuery()
    const onChange = () => applyTheme('system')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [theme])

  const value = useMemo(() => ({ detail, setDetail, theme, setTheme }), [detail, theme])
  return <SettingsContext value={value}>{children}</SettingsContext>
}

export function useSettings(): Settings {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings phải nằm trong SettingsProvider')
  return ctx
}
