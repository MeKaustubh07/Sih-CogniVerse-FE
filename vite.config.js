import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    cors: true, // respond with Access-Control-Allow-Origin: *
    proxy: {
      '/question': {
        target: 'http://192.0.0.2:5001',  // Flask backend
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/question/, ''), // strips /question prefix
      },
    },
  },
})