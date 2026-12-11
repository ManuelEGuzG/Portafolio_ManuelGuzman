/** @type {import('tailwindcss').Config} */
// -----------------------------------------------------------------------------
// Configuración de Tailwind CSS
// -----------------------------------------------------------------------------
// Aquí se define el "sistema de diseño" del sitio: colores, tipografías y
// utilidades personalizadas. Si quieres cambiar la paleta de colores o las
// fuentes de TODO el sitio, este es el único lugar que necesitas tocar.
// -----------------------------------------------------------------------------
export default {
  // 'content' le dice a Tailwind en qué archivos buscar clases usadas,
  // para incluir solo el CSS necesario en el build final.
  content: ['./index.html', './codigo/**/*.{js,ts,jsx,tsx}'],

  theme: {
    extend: {
      // Familias tipográficas. Se usan así en las clases: font-display, font-sans, font-mono
      fontFamily: {
        display: ['"Sora"', 'ui-sans-serif', 'system-ui', 'sans-serif'], // Títulos grandes
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'], // Texto normal / párrafos
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'] // Etiquetas, tags, datos técnicos
      },

      // Paleta de colores personalizada (tema "plano técnico / sistemas").
      // Uso: bg-ink, text-signal, border-line, etc.
      colors: {
        ink: '#050505',
        surface: '#1B1B1B',
        surface2: '#1B1B1B',
        line: '#3D3D3D',
        pizarra: '#3D3D3D',
        gris: '#A8A8A8',
        paper: '#F2F2F2',
        muted: '#A8A8A8',
        signal: '#F2F2F2',
        signalWarm: '#A8A8A8'
      },

      // Fondo tipo "cuadrícula de plano técnico", usado en Hero y Contacto.
      backgroundImage: {
        blueprint:
          'linear-gradient(to right, #1B1B1B 1px, transparent 1px), linear-gradient(to bottom, #1B1B1B 1px, transparent 1px)'
      },
      backgroundSize: {
        blueprint: '40px 40px'
      },

      // Sombra de resplandor (glow) usada en botones y elementos destacados.
      boxShadow: {
        glow: '0 0 0 1px #3D3D3D, 0 0 40px -8px #1B1B1B'
      }
    }
  },
  plugins: []
}
