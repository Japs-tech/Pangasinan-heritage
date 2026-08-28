import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Keeps bundles small and split, important for 3G/4G users
    target: 'es2018',
    cssCodeSplit: true,
    sourcemap: false
  }
})
