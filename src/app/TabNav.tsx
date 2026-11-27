import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { TABS } from './tabs'

// Điện thoại: thanh tab dưới đáy. Màn hình rộng (md+): cột bên trái.
export function TabNav() {
  const { t } = useTranslation()
  return (
    <nav
      aria-label={t('tabs.label')}
      className="fixed inset-x-0 bottom-0 z-10 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:sticky md:top-0 md:h-dvh md:w-56 md:shrink-0 md:overflow-y-auto md:border-t-0 md:border-r md:bg-slate-50 md:pb-0 dark:border-slate-800 dark:bg-slate-950/95 md:dark:bg-slate-900"
    >
      <div className="hidden px-4 pt-5 pb-4 md:block">
        <div className="text-xl font-semibold">{t('app.name')}</div>
        <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t('app.tagline')}</div>
      </div>
      <ul className="flex md:flex-col md:gap-1 md:px-2">
        {TABS.map(({ id, path, icon: Icon }) => (
          <li key={id} className="flex-1 md:flex-none">
            <NavLink
              to={path}
              className={({ isActive }) =>
                `flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-[11px] font-medium md:min-h-11 md:flex-row md:justify-start md:gap-3 md:rounded-lg md:px-3 md:text-sm ${
                  isActive
                    ? 'text-blue-700 md:bg-blue-50 dark:text-blue-300 md:dark:bg-blue-950'
                    : 'text-slate-600 hover:text-slate-900 md:hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white md:dark:hover:bg-slate-800'
                }`
              }
            >
              <Icon className="size-6 md:size-5" aria-hidden />
              <span className="text-center leading-tight">{t(`tabs.${id}`)}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
