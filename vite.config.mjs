import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [tailwindcss(), viteSingleFile()],
  resolve: {alias: {'@': fileURLToPath(new URL('./prototype', import.meta.url))}},
})
