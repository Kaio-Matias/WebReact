import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://api.ponto-refeitorio.valedourado.com.br:8091',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
