import { cambiarIdioma, usarIdioma } from '@/composables/usarIdioma.js'

const idiomas = [
  { codigo: 'es', nombre: 'Español' },
  { codigo: 'en', nombre: 'English' },
  { codigo: 'fr', nombre: 'Français' }
]

export default function SelectorIdioma({ claro = false }) {
  const idioma = usarIdioma()
  const etiqueta = idioma === 'es' ? 'Seleccionar idioma' : idioma === 'en' ? 'Choose language' : 'Choisir la langue'

  return (
    <div role="group" aria-label={etiqueta} className={`selector-idioma inline-flex items-center gap-0.5 rounded-full border p-1 ${claro ? 'selector-idioma--claro bg-paper' : 'border-line bg-ink'}`}>
      {idiomas.map((opcion) => (
        <button
          key={opcion.codigo}
          type="button"
          aria-label={opcion.nombre}
          aria-pressed={idioma === opcion.codigo}
          data-cursor-label={opcion.nombre}
          className={`rounded-full px-2 py-1.5 font-mono text-[10px] tracking-wide transition-colors duration-200 ${idioma === opcion.codigo ? (claro ? 'bg-ink text-paper' : 'bg-paper text-ink') : (claro ? 'text-gris hover:text-ink' : 'text-muted hover:text-paper')}`}
          onClick={() => cambiarIdioma(opcion.codigo)}
        >
          {opcion.codigo.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
