import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// GitHub Pages: https://olivernguyen2611.github.io/orthosurg/ (repo viết thường)
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/orthosurg/' : '/',
  plugins: [react(), tailwindcss()],
  server: {
    host: true, // mở cho LAN: iPad/iPhone cùng Wi-Fi vào http://<IP-PC>:5173
    port: 5173,
    strictPort: true,
  },
  preview: { host: true, port: 4173, strictPort: true },
}))
