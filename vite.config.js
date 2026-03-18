import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: "/radar-jungle-in-iran/",
  plugins: [react()],
})
