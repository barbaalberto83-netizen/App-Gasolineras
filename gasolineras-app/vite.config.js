import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración para publicar la aplicación
// en GitHub Pages.
export default defineConfig({

  // Nombre del repositorio de GitHub.
  // GitHub Pages publicará la aplicación
  // dentro de esta ruta.
  base: '/App-Gasolineras/',

  // Plugin necesario para utilizar React.
  plugins: [react()],
})