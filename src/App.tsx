// Màn hình tạm của GĐ 0 · bước 2: chỉ để kiểm tra app chạy trên PC và iPad.
// Khung 5 tab và các nút chuyển sẽ thay màn hình này ở bước sau.
export default function App() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-white p-6 text-center text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <h1 className="text-3xl font-semibold">OrthoSurg</h1>
      <p className="text-slate-600 dark:text-slate-400">
        Học kết hợp xương cơ bản theo AO
      </p>
      <p className="text-sm text-slate-500">
        Đang chạy: {window.location.host}
      </p>
    </main>
  )
}
