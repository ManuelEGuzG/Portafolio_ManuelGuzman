import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './ChromaGrid.css'

const limitar = (valor, minimo = 0, maximo = 1) => {
  const numero = Number(valor)
  return Number.isFinite(numero) ? Math.min(maximo, Math.max(minimo, numero)) : minimo
}

function colorConOpacidad(color, opacidad) {
  const hexadecimal = color.replace('#', '')
  if (!/^[\da-f]{6}$/i.test(hexadecimal)) return `rgba(242, 242, 242, ${opacidad})`

  const valor = Number.parseInt(hexadecimal, 16)
  const rojo = (valor >> 16) & 255
  const verde = (valor >> 8) & 255
  const azul = valor & 255
  return `rgba(${rojo}, ${verde}, ${azul}, ${opacidad})`
}

export default function ChromaGrid({
  items = [],
  columns = 3,
  minCardWidth = 220,
  gap = 18,
  radius = 260,
  softness = 0.32,
  damping = 0.24,
  fadeOut = 0.35,
  grayscale = 0.9,
  dim = 0.15,
  glow = 0.32,
  borderGlow = 0.45,
  reveal = 'spotlight',
  aspectRatio = '4 / 3',
  cardRadius = 14,
  showInfo = true,
  frame = false,
  theme = 'dark',
  className = ''
}) {
  const rootRef = useRef(null)
  const [visibleColumns, setVisibleColumns] = useState(columns)
  const settingsRef = useRef({ damping, fadeOut })
  settingsRef.current = { damping, fadeOut }

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const actualizarPosiciones = () => {
      const limite = root.getBoundingClientRect()
      root.querySelectorAll('[data-chroma-area]').forEach((area) => {
        const caja = area.getBoundingClientRect()
        area.style.setProperty('--chroma-offset-x', `${caja.left - limite.left}px`)
        area.style.setProperty('--chroma-offset-y', `${caja.top - limite.top}px`)
      })
    }

    const ajustarColumnas = () => {
      const ancho = root.clientWidth
      const anchoMinimo = Math.max(1, Number(minCardWidth)) + Math.max(0, Number(gap))
      const columnasDisponibles = Math.max(1, Math.floor((ancho + Math.max(0, Number(gap))) / anchoMinimo))
      const siguientesColumnas = Math.max(1, Math.min(Math.floor(Number(columns)) || 1, columnasDisponibles))
      setVisibleColumns((actuales) => actuales === siguientesColumnas ? actuales : siguientesColumnas)
      actualizarPosiciones()
    }

    ajustarColumnas()
    const observer = new ResizeObserver(ajustarColumnas)
    observer.observe(root)

    return () => observer.disconnect()
  }, [columns, gap, items, minCardWidth])

  useEffect(() => {
    const root = rootRef.current
    if (!root || reveal !== 'spotlight') return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const point = { x: 0, y: 0, targetX: 0, targetY: 0, power: 0, targetPower: 0, last: 0, initialized: false }
    let rafId = 0
    let reduce = reduceMotion.matches

    const aplicarPunto = () => {
      root.style.setProperty('--chroma-x', `${point.x}px`)
      root.style.setProperty('--chroma-y', `${point.y}px`)
      root.style.setProperty('--chroma-power', String(point.power))
    }

    const animar = (ahora) => {
      rafId = 0
      const delta = Math.min(50, point.last ? ahora - point.last : 16)
      point.last = ahora
      const ajustes = settingsRef.current
      const factorPosicion = 1 - Math.exp(-delta / (Math.max(0.01, ajustes.damping) * 1000))
      const tiempoSalida = point.targetPower ? ajustes.damping : ajustes.fadeOut
      const factorOpacidad = 1 - Math.exp(-delta / (Math.max(0.01, tiempoSalida) * 1000))

      point.x += (point.targetX - point.x) * factorPosicion
      point.y += (point.targetY - point.y) * factorPosicion
      point.power += (point.targetPower - point.power) * factorOpacidad
      aplicarPunto()

      const estable = Math.abs(point.x - point.targetX) < 0.2
        && Math.abs(point.y - point.targetY) < 0.2
        && Math.abs(point.power - point.targetPower) < 0.01
      if (!estable) rafId = window.requestAnimationFrame(animar)
      else {
        point.x = point.targetX
        point.y = point.targetY
        point.power = point.targetPower
        aplicarPunto()
        point.last = 0
      }
    }

    const solicitarAnimacion = () => {
      if (!rafId) rafId = window.requestAnimationFrame(animar)
    }

    const actualizarObjetivo = (evento) => {
      const caja = root.getBoundingClientRect()
      point.targetX = evento.clientX - caja.left
      point.targetY = evento.clientY - caja.top
      point.targetPower = 1
      if (!point.initialized) {
        point.x = point.targetX
        point.y = point.targetY
        point.initialized = true
      }
      if (reduce) {
        point.x = point.targetX
        point.y = point.targetY
        point.power = 1
        aplicarPunto()
      } else {
        solicitarAnimacion()
      }
    }

    const ocultarObjetivo = () => {
      point.targetPower = 0
      if (reduce) {
        point.power = 0
        aplicarPunto()
      } else {
        solicitarAnimacion()
      }
    }

    const cambiarMovimientoReducido = (evento) => {
      reduce = evento.matches
      if (reduce) {
        if (rafId) window.cancelAnimationFrame(rafId)
        rafId = 0
        point.x = point.targetX
        point.y = point.targetY
        point.power = point.targetPower
        aplicarPunto()
      }
    }

    root.addEventListener('pointermove', actualizarObjetivo)
    root.addEventListener('pointerdown', actualizarObjetivo)
    root.addEventListener('pointerleave', ocultarObjetivo)
    reduceMotion.addEventListener('change', cambiarMovimientoReducido)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      root.removeEventListener('pointermove', actualizarObjetivo)
      root.removeEventListener('pointerdown', actualizarObjetivo)
      root.removeEventListener('pointerleave', ocultarObjetivo)
      reduceMotion.removeEventListener('change', cambiarMovimientoReducido)
    }
  }, [reveal])

  if (!items.length) return null

  const style = {
    '--chroma-columns': visibleColumns,
    '--chroma-min-width': `${Math.max(1, Number(minCardWidth))}px`,
    '--chroma-gap': `${Math.max(0, Number(gap))}px`,
    '--chroma-radius': `${Math.max(0, Number(radius))}px`,
    '--chroma-softness': `${limitar(softness) * 100}%`,
    '--chroma-grayscale': limitar(grayscale),
    '--chroma-dim': limitar(dim),
    '--chroma-aspect-ratio': aspectRatio
  }

  return (
    <div
      ref={rootRef}
      className={`chroma-grid${className ? ` ${className}` : ''}`}
      data-reveal={reveal}
      data-theme={theme}
      style={style}
    >
      <div className="chroma-grid__inner">
        {items.map((item, index) => {
          const accent = item.accent || '#A8A8A8'
          const cardStyle = {
            '--chroma-accent': accent,
            '--chroma-glow-color': colorConOpacidad(accent, limitar(glow)),
            '--chroma-border-color': colorConOpacidad(accent, limitar(borderGlow)),
            '--chroma-glow-size': `${Math.round(30 * limitar(glow))}px`,
            '--chroma-card-radius': `${Math.max(0, Number(cardRadius))}px`
          }
          const Card = item.url ? Link : 'article'
          const navigation = item.url ? { to: item.url } : {}

          return (
            <Card
              key={item.id ?? `${item.title}-${index}`}
              {...navigation}
              className={`chroma-card${frame ? ' chroma-card--framed' : ''}`}
              style={cardStyle}
              aria-label={item.url ? [item.title, item.subtitle].filter(Boolean).join(' — ') : undefined}
            >
              <div className="chroma-card__media" data-chroma-area>
                {item.image ? (
                  <>
                    <img
                      className="chroma-card__image chroma-card__image--mono"
                      src={item.image}
                      alt={item.alt ?? item.title ?? ''}
                      loading="lazy"
                      decoding="async"
                    />
                    <img
                      className="chroma-card__image chroma-card__image--color"
                      src={item.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                    />
                  </>
                ) : <span className="chroma-card__placeholder" aria-hidden="true" />}
                <span className="chroma-card__wash" aria-hidden="true" />
              </div>
              {showInfo && (
                <div className="chroma-card__info">
                  <span className="chroma-card__title">{item.title}</span>
                  {item.subtitle && <span className="chroma-card__subtitle">{item.subtitle}</span>}
                </div>
              )}
              <span className="chroma-card__border-glow" data-chroma-area aria-hidden="true" />
            </Card>
          )
        })}
      </div>
    </div>
  )
}
