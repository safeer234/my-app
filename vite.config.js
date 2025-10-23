import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/my-app/', // <-- EXACT repo name, trailing slash important
  plugins: [react()]
})