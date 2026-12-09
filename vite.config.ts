import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages sirve el proyecto en /NorskLingo/.
// En desarrollo usamos la raíz para que sea cómodo.
export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/NorskLingo/' : '/',
  plugins: [react()],
}))
