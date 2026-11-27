import { useTranslation } from 'react-i18next'
import type { TabId } from './tabs'

// Trang tạm cho từng tab ở GĐ 0.
export function PlaceholderPage({ tab }: { tab: TabId }) {
  const { t } = useTranslation()
  return (
    <section>
      <h1 className="text-2xl font-semibold">{t(`pages.${tab}`)}</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">{t('pages.placeholder')}</p>
    </section>
  )
}
