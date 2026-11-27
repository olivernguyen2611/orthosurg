import { useTranslation } from 'react-i18next'
import type { Lesson, Locale } from '../../lib/content/types'
import { useSettings } from '../../lib/settings/SettingsContext'
import { RichText } from './RichText'

export function LessonView({ lesson }: { lesson: Lesson }) {
  const { t, i18n } = useTranslation()
  const { detail } = useSettings()
  const lang: Locale = i18n.language === 'en' ? 'en' : 'vi'
  const isDraft = lesson.status === 'draft'

  return (
    <article className="max-w-3xl leading-relaxed">
      <header className="mb-6">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span>{t('learn.module', { module: lesson.module })}</span>
          {isDraft && (
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
              {t('learn.draftBadge')}
            </span>
          )}
        </div>
        <h1 className="mt-1 text-2xl font-semibold md:text-3xl">{lesson.title[lang]}</h1>
      </header>

      <section className="mb-8 rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/50">
        <h2 className="font-semibold">{t('learn.objectives')}</h2>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5">
          {lesson.objectives.map((o, i) => (
            <li key={i}>{o[lang]}</li>
          ))}
        </ol>
      </section>

      {lesson.sections.map((s) => (
        <section key={s.id} id={s.id} className="mb-8">
          <h2 className="text-xl font-semibold">{s.heading[lang]}</h2>
          <RichText text={s.body[detail][lang]} />
        </section>
      ))}

      {isDraft && lesson.toVerify && lesson.toVerify.length > 0 && (
        <section className="mb-8 rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/40">
          <h2 className="font-semibold">{t('learn.toVerify')}</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm">
            {lesson.toVerify.map((v, i) => (
              <li key={i}>{v}</li>
            ))}
          </ul>
        </section>
      )}

      <footer className="border-t border-slate-200 pt-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
        <h2 className="font-semibold text-slate-800 dark:text-slate-200">{t('learn.sources')}</h2>
        <ol className="mt-2 list-decimal space-y-2 pl-5">
          {lesson.sources.map((src, i) => (
            <li key={i}>
              {src.url ? (
                <a href={src.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center py-1 underline decoration-slate-400 underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300">
                  {src.title}
                </a>
              ) : (
                src.title
              )}
              {isDraft && src.note && <span className="ml-1 text-amber-700 dark:text-amber-400">({src.note})</span>}
            </li>
          ))}
        </ol>
        <p className="mt-3">{t('learn.updated', { version: lesson.version, date: lesson.updatedAt })}</p>
      </footer>
    </article>
  )
}
