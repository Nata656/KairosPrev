import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// O site é publicado na Cloudflare, na raiz do endereço ('/').
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
