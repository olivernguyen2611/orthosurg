import { describe, expect, it } from 'vitest'
import en from '../i18n/locales/en.json'
import vi from '../i18n/locales/vi.json'
import { validateLesson } from './validate'

const lessonFiles = import.meta.glob('/content/lessons/*.json', { eager: true, import: 'default' })

describe('content/lessons', () => {
  it('có ít nhất 1 bài', () => {
    expect(Object.keys(lessonFiles).length).toBeGreaterThan(0)
  })

  for (const [path, data] of Object.entries(lessonFiles)) {
    it(`${path} hợp lệ theo schema`, () => {
      expect(validateLesson(data, path)).toEqual([])
    })

    it(`${path}: id trùng tên file`, () => {
      expect(path.endsWith(`/${(data as { id: string }).id}.json`)).toBe(true)
    })
  }

  it('bắt được lỗi: thiếu bản tiếng Anh và thiếu detail', () => {
    const bad = {
      id: 'x', version: 1, updatedAt: '2026-01-01', status: 'draft', module: 'M1',
      sources: [{ title: 's' }], title: { vi: 'a', en: '' }, objectives: [{ vi: 'a', en: 'b' }],
      sections: [{ id: 's1', heading: { vi: 'a', en: 'b' }, body: { short: { vi: 'a', en: 'b' } } }],
    }
    const errors = validateLesson(bad, 'bad')
    expect(errors.some((e) => e.includes('title.en'))).toBe(true)
    expect(errors.some((e) => e.includes('body.detail'))).toBe(true)
  })
})

describe('file dịch', () => {
  const keys = (o: object, p = ''): string[] =>
    Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? keys(v, `${p}${k}.`) : [`${p}${k}`]))

  it('vi và en có cùng bộ khóa', () => {
    expect(keys(en).sort()).toEqual(keys(vi).sort())
  })
})
