import { copyFileSync, existsSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = resolve(process.cwd(), 'dist')
const generated = resolve(dist, 'app.html')
const target = resolve(dist, 'index.html')

if (!existsSync(generated)) {
  console.error('No se generó dist/app.html; revisá la entrada de Vite.')
  process.exit(1)
}

copyFileSync(generated, target)
rmSync(generated)
console.log('Build listo: dist/index.html')
