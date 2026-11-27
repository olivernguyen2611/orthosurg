import type { Lesson } from './types'
import { assertLesson } from './validate'

// Nạp mọi bài trong content/lessons/*.json lúc build.
// Ở bản build, bài nháp đã bị plugin strip-drafts (vite.config.ts) thay bằng null.
const files = import.meta.glob('/content/lessons/*.json', { eager: true, import: 'default' })

const all: Lesson[] = Object.entries(files)
  .filter(([, data]) => data !== null)
  .map(([path, data]) => assertLesson(data, path))
  .sort((a, b) => a.module.localeCompare(b.module) || a.id.localeCompare(b.id))

/** Chế độ học chỉ hiện bài đã duyệt. Khi chạy dev (localhost/LAN) hiện thêm bản nháp để người dùng duyệt. */
// Lọc thêm lần nữa ở đây phòng khi plugin bị tắt.
export const SHOW_DRAFTS = import.meta.env.DEV

export const lessons: Lesson[] = all.filter((l) => l.status === 'reviewed' || SHOW_DRAFTS)

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id)
}
