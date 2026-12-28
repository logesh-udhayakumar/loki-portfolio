import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The 3D shape is a separate file that only loads on wide screens
  build: { chunkSizeWarningLimit: 1000 },
})
