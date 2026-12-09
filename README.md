# 🐧 NorskLingo

Aprendé **noruego (bokmål)** gratis, divertido y desde el **español rioplatense**. Una web app mobile-first inspirada en Duolingo, con Puffi, un frailecillo que te acompaña en cada lección.

> **Probalo:** https://muracciolei.github.io/NorskLingo/

<p align="center">
  <img src="docs/camino.png" alt="Camino de aprendizaje" width="30%" />
  <img src="docs/leccion.png" alt="Lección" width="30%" />
  <img src="docs/practica.png" alt="Práctica completada" width="30%" />
</p>

## ✨ Qué incluye

- **10 unidades · 50 lecciones**: desde saludos y presentaciones hasta viajes, comida, clima, trabajo y cultura noruega.
- **Contenido real**: ~240 palabras y ~160 oraciones en noruego, con traducciones y explicaciones en español argentino (voseo incluido).
- **6 tipos de ejercicios**: opción múltiple, escuchar, unir pares, completar, ordenar palabras y escribir.
- **Audio con voz noruega** usando la Web Speech API (sin archivos externos).
- **Gamificación completa**: XP, gemas, 5 corazones con recarga, racha diaria, metas, congeladores de racha, logros y ligas semanales.
- **Práctica inteligente**: repaso de errores, tarjetas (flashcards), práctica libre y guía gramatical por unidad.
- **Progreso guardado** en `localStorage`, sin cuentas ni servidores.
- **PWA instalable** con service worker y soporte offline del app shell.
- **Pensada para el celular**: layout responsive, navegación por pestañas y animaciones.

## 🛠️ Stack

- [Vite](https://vitejs.dev/) + [React 18](https://react.dev/) + TypeScript
- [lucide-react](https://lucide.dev/) para iconografía
- CSS propio (sin frameworks), fuente Nunito
- GitHub Pages + GitHub Actions para el deploy

## 🚀 Desarrollo local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # compila a dist/
npm run preview  # previsualiza el build de producción
```

## 📦 Deploy

El sitio se publica en **GitHub Pages desde `main` / `(root)`**: la raíz del repo contiene el build ya compilado (`index.html`, `assets/` y los archivos PWA). Así no hace falta cambiar nada en la configuración de Pages.

Para actualizar:

```bash
npm run deploy
```

Ese comando compila, copia el resultado a la raíz, commitea y pushea `main`. También refresca la rama `gh-pages` por si se usa como alternativa.

> Si alguna vez Pages quedó apuntando a **GitHub Actions** o a **`gh-pages`**, la fuente correcta es **Deploy from a branch → `main` → `/ (root)`**.

## 📚 Estructura

```
src/
├── components/     # pantallas y componentes de UI
├── data/           # currículum, logros y contenido del curso
├── lib/            # estado, progreso, ejercicios, audio, fechas
├── App.tsx         # shell de la app
├── store.tsx       # store global con persistencia
└── styles.css      # estilos de toda la app
public/             # íconos, manifest y service worker
```

---

Hecho con cariño para aprender noruego desde Argentina. 🇦🇷🇳🇴
