import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const ICA_PROXY_TARGET = 'http://localhost:8787'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/ica-agent': {
        target: ICA_PROXY_TARGET,
        changeOrigin: true,
        secure: false,
      },
      '/api/health': {
        target: ICA_PROXY_TARGET,
        changeOrigin: true,
        secure: false,
      },
    },
  },
})

// Made with Bob
