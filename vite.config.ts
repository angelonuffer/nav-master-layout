import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte()],
  build: {
    lib: {
      entry: 'src/BibliotecaLayout.svelte',
      name: 'BibliotecaLayout',
      fileName: 'biblioteca-layout',
      formats: ['es'],
    },
    rollupOptions: {
      external: ['svelte', 'phosphor-svelte'],
    },
  },
})
