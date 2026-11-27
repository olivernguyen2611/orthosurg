import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

// Bản build (deploy) không chứa nội dung nháp: file content/**.json có status "draft" bị thay bằng null.
// Khi chạy dev (localhost/LAN) vẫn nạp bản nháp để người dùng duyệt.
function stripDrafts(): Plugin {
  return {
    name: 'orthosurg:strip-drafts',
    apply: 'build',
    enforce: 'pre',
    transform(code, id) {
      if (!/[\/]content[\/].+\.json$/.test(id)) return
      try {
        if (JSON.parse(code)?.status === 'draft') return { code: 'null', map: null }
      } catch {
        // JSON lỗi: để plugin json của Vite báo lỗi như bình thường
      }
    },
  }
}

// GitHub Pages: https://olivernguyen2611.github.io/orthosurg/ (repo viết thường)
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/orthosurg/' : '/',
  plugins: [stripDrafts(), react(), tailwindcss()],
  server: {
    host: true, // mở cho LAN: iPad/iPhone cùng Wi-Fi vào http://<IP-PC>:5173
    port: 5173,
    strictPort: true,
  },
  preview: { host: true, port: 4173, strictPort: true },
}))
