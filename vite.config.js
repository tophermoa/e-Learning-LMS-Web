import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  // base: '/Dashtic/preview/', use while make it live give a valid base path instade of the dummy path.
  plugins: [react()],
  define: {
    'process.env': {}
  },
  build: {
    chunkSizeWarningLimit: 5000,
    minify: true,
    sourcemap: true
  },
  css: {
    devSourcemap: true, // aktifkan sourcemap untuk CSS
  },
  server: {
    host: true,
  },
  node: { global: true },
})
