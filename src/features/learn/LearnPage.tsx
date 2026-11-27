import { useTranslation } from 'react-i18next'
import { lessons } from '../../lib/content/lessons'
import { LessonView } from './LessonView'

// GĐ 0: tab Học hiện bài đầu tiên. Danh sách bài và đường dẫn từng bài sẽ làm ở GĐ 3.
export default function LearnPage() {
  const { t } = useTranslation()
  const lesson = lessons[0]
  if (!lesson) {
    return (
      <section>
        <h1 className="text-2xl font-semibold">{t('pages.learn')}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">{t('learn.empty')}</p>
      </section>
    )
  }
  return <LessonView lesson={lesson} />
}
