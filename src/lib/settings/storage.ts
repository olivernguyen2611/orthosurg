// Đọc/ghi localStorage an toàn: Safari chế độ riêng tư hoặc khi bị chặn có thể ném lỗi.
const PREFIX = 'orthosurg.'

export function readSetting<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const value = localStorage.getItem(PREFIX + key)
    return value !== null && (allowed as readonly string[]).includes(value) ? (value as T) : fallback
  } catch {
    return fallback
  }
}

export function writeSetting(key: string, value: string): void {
  try {
    localStorage.setItem(PREFIX + key, value)
  } catch {
    // Không lưu được thì vẫn chạy, chỉ mất lựa chọn khi tải lại.
  }
}
