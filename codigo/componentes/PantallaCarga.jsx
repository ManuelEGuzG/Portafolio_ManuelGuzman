import { useEffect, useRef, useState } from 'react'
import './PantallaCarga.css'

const CLAVE_SESION = 'portfolio-preloader-shown'

export default function PantallaCarga({
  duration = 1050,
  soloUnaVezPorSesion = true,
  onComplete
}) {
  const [visible, setVisible] = useState(false)
  const [saliendo, setSaliendo] = useState(false)
  const [progreso, setProgreso] = useState(8)
  const [ciclo, setCiclo] = useState(0)
  const temporizadores = useRef([])
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  const iniciarCarga = () => {
    temporizadores.current.forEach((temporizador) => window.clearTimeout(temporizador))
    temporizadores.current = []
    try {
      sessionStorage.removeItem(CLAVE_SESION)
    } catch {}
    setVisible(true)
    setSaliendo(false)
    setProgreso(8)
    setCiclo((valor) => valor + 1)
  }

  useEffect(() => {
    setVisible(true)
    setSaliendo(false)
    setProgreso(8)

    if (soloUnaVezPorSesion) {
      try {
        if (sessionStorage.getItem(CLAVE_SESION) === 'true') {
          onCompleteRef.current?.()
          return undefined
        }
      } catch {
        // Session storage puede estar bloqueado; el fallback mantiene el preloader seguro.
      }
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      try {
        if (soloUnaVezPorSesion) sessionStorage.setItem(CLAVE_SESION, 'true')
      } catch {}
      onCompleteRef.current?.()
      return undefined
    }

    const iniciado = performance.now()
    let raf = 0
    let cancelado = false

    const cerrar = () => {
      if (cancelado) return
      cancelado = true
      cancelAnimationFrame(raf)
      setProgreso(100)
      setSaliendo(true)
      const temporizadorSalida = window.setTimeout(() => {
        setVisible(false)
        try {
          if (soloUnaVezPorSesion) sessionStorage.setItem(CLAVE_SESION, 'true')
        } catch {}
        onCompleteRef.current?.()
      }, 420)
      temporizadores.current.push(temporizadorSalida)
    }

    const actualizar = (ahora) => {
      if (cancelado) return
      const elapsed = ahora - iniciado
      const animado = Math.min(92, 8 + (elapsed / duration) * 84)
      setProgreso(animado)
      if (elapsed < duration) raf = requestAnimationFrame(actualizar)
    }
    raf = requestAnimationFrame(actualizar)

    const temporizadorFallback = window.setTimeout(cerrar, Math.max(duration + 180, 1250))
    temporizadores.current.push(temporizadorFallback)

    Promise.resolve(document.fonts?.ready).then(() => {
      const restante = Math.max(0, duration - (performance.now() - iniciado))
      const temporizadorContenido = window.setTimeout(cerrar, restante)
      temporizadores.current.push(temporizadorContenido)
    }).catch(cerrar)

    return () => {
      cancelado = true
      cancelAnimationFrame(raf)
      temporizadores.current.forEach((temporizador) => window.clearTimeout(temporizador))
    }
  }, [duration, soloUnaVezPorSesion, ciclo])

  if (!visible) return null

  return (
    <div className={`pantalla-carga${saliendo ? ' pantalla-carga--saliendo' : ''}`} role="status" aria-label="Cargando portafolio">
      <div className="pantalla-carga__contenido">
        <div className="pantalla-carga__marca" aria-hidden="true">
          MEGG<span>/dev</span>
        </div>
        <div className="pantalla-carga__linea" aria-hidden="true">
          <span style={{ transform: `scaleX(${progreso / 100})` }} />
        </div>
        <span className="pantalla-carga__valor" aria-live="polite">
          {Math.round(progreso).toString().padStart(3, '0')}%
        </span>
        <button type="button" className="pantalla-carga__recargar" onClick={iniciarCarga}>
          Recargar
        </button>
      </div>
    </div>
  )
}
