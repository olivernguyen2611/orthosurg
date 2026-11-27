import type { Bilingual, Lesson, LayeredText } from './types'

// Kiểm tra cấu trúc khi nạp nội dung. Trả về danh sách lỗi (rỗng = hợp lệ).

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const isText = (v: unknown) => typeof v === 'string' && v.trim().length > 0

function checkBilingual(v: unknown, path: string, errors: string[]): v is Bilingual {
  if (!isObj(v)) return (errors.push(`${path}: thiếu { vi, en }`), false)
  if (!isText(v.vi)) errors.push(`${path}.vi: trống`)
  if (!isText(v.en)) errors.push(`${path}.en: trống`)
  return true
}

function checkLayered(v: unknown, path: string, errors: string[]): v is LayeredText {
  if (!isObj(v)) return (errors.push(`${path}: thiếu { short, detail }`), false)
  checkBilingual(v.short, `${path}.short`, errors)
  checkBilingual(v.detail, `${path}.detail`, errors)
  return true
}

export function validateLesson(data: unknown, file = '?'): string[] {
  const e: string[] = []
  const p = (s: string) => `${file}: ${s}`
  if (!isObj(data)) return [p('không phải object')]

  if (!isText(data.id)) e.push(p('id trống'))
  if (typeof data.version !== 'number') e.push(p('version phải là số'))
  if (typeof data.updatedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data.updatedAt)) e.push(p('updatedAt phải dạng YYYY-MM-DD'))
  if (data.status !== 'draft' && data.status !== 'reviewed') e.push(p('status phải là draft | reviewed'))
  if (!Array.isArray(data.sources) || data.sources.length === 0) e.push(p('sources phải có ít nhất 1 nguồn'))
  else data.sources.forEach((s, i) => { if (!isObj(s) || !isText(s.title)) e.push(p(`sources[${i}].title trống`)) })
  if (!/^M[1-6]$/.test(String(data.module))) e.push(p('module phải là M1–M6'))
  checkBilingual(data.title, p('title'), e)

  if (!Array.isArray(data.objectives) || data.objectives.length === 0) e.push(p('objectives trống'))
  else data.objectives.forEach((o, i) => checkBilingual(o, p(`objectives[${i}]`), e))

  if (!Array.isArray(data.sections) || data.sections.length === 0) e.push(p('sections trống'))
  else {
    const ids = new Set<string>()
    data.sections.forEach((s, i) => {
      if (!isObj(s)) return void e.push(p(`sections[${i}] không phải object`))
      if (!isText(s.id)) e.push(p(`sections[${i}].id trống`))
      else if (ids.has(s.id as string)) e.push(p(`sections[${i}].id trùng: ${s.id}`))
      else ids.add(s.id as string)
      checkBilingual(s.heading, p(`sections[${i}].heading`), e)
      checkLayered(s.body, p(`sections[${i}].body`), e)
    })
  }

  if (data.status === 'reviewed' && Array.isArray(data.toVerify) && data.toVerify.length > 0)
    e.push(p('bài reviewed không được còn toVerify'))
  return e
}

export function assertLesson(data: unknown, file?: string): Lesson {
  const errors = validateLesson(data, file)
  if (errors.length) throw new Error('Nội dung không hợp lệ:\n' + errors.join('\n'))
  return data as Lesson
}
