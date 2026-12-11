import { useEffect, useState } from 'react'
import { usarIdioma } from '@/composables/usarIdioma.js'

const locales = {
  es: 'es-CR',
  en: 'en-US',
  fr: 'fr-FR'
}

function esperarAlSiguienteSegundo() {
  return 1_000 - (Date.now() % 1_000)
}

export default function RelojNavegacion({ claro = false }) {
  const idioma = usarIdioma()
  const locale = locales[idioma] ?? locales.es
  const [ahora, setAhora] = useState(() => new Date())

  useEffect(() => {
    let temporizador
    const actualizar = () => {
      setAhora(new Date())
      temporizador = window.setTimeout(actualizar, esperarAlSiguienteSegundo())
    }

    temporizador = window.setTimeout(actualizar, esperarAlSiguienteSegundo())
    return () => window.clearTimeout(temporizador)
  }, [])

  const fechaLarga = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(ahora)
  const fechaCompacta = new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit'
  }).format(ahora)
  const hora = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).format(ahora)
  const etiquetaAccesible = new Intl.DateTimeFormat(locale, {
    dateStyle: 'full',
    timeStyle: 'medium'
  }).format(ahora)

  return (
    <time
      className={`nav-clock${claro ? ' nav-clock--claro' : ''}`}
      dateTime={ahora.toISOString()}
      aria-label={etiquetaAccesible}
    >
      <span className="nav-clock__date nav-clock__date--larga">{fechaLarga}</span>
      <span className="nav-clock__date nav-clock__date--compacta">{fechaCompacta}</span>
      <span className="nav-clock__time">{hora}</span>
    </time>
  )
}
