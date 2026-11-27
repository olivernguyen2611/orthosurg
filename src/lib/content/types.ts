// Schema nội dung OrthoSurg. Quy ước chung: xem CLAUDE.md, mục "Nội dung tách khỏi code".

export type Locale = 'vi' | 'en'

/** Văn bản song ngữ. */
export type Bilingual = { vi: string; en: string }

/** Văn bản song ngữ có 2 mức: rút gọn và chi tiết. Mỗi mức là một bản đầy đủ, không nối vào nhau. */
export type LayeredText = { short: Bilingual; detail: Bilingual }

export type ContentStatus = 'draft' | 'reviewed'

export type Source = {
  title: string
  url?: string
  /** Trường/đoạn nào dùng nguồn này (tuỳ chọn). */
  field?: string
  note?: string
}

/** Trường chung của mọi loại nội dung. */
export type ContentBase = {
  id: string
  version: number
  /** Ngày ISO, ví dụ "2026-11-27". */
  updatedAt: string
  sources: Source[]
  status: ContentStatus
  /** Các điểm "CẦN XÁC MINH" còn mở, chỉ hiện khi xem bản nháp. */
  toVerify?: string[]
}

export type ModuleId = 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6'

/**
 * Một phần của bài. `body` là văn bản thuần:
 * - đoạn cách nhau bằng một dòng trống;
 * - dòng bắt đầu bằng "- " là gạch đầu dòng.
 */
export type LessonSection = {
  id: string
  heading: Bilingual
  body: LayeredText
}

export type Lesson = ContentBase & {
  module: ModuleId
  title: Bilingual
  /** 2–3 mục tiêu học ở đầu bài. */
  objectives: Bilingual[]
  sections: LessonSection[]
  /** id các bài liên quan. */
  related?: string[]
  /** Cảnh 3D minh hoạ (từ GĐ 1). */
  sceneId?: string
}
