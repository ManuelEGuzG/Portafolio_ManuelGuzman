import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import SelectorIdioma from './SelectorIdioma.jsx'
import RelojNavegacion from './RelojNavegacion.jsx'
import { solicitarTransicionPerfil } from './transicionPerfil'
import { t, usarIdioma } from '@/composables/usarIdioma.js'

const seccionesInicio = [
  { id: 'proyectos', etiqueta: 'projects' },
  { id: 'sobre-mi', etiqueta: 'profile' },
  { id: 'contacto', etiqueta: 'contact' }
]

const seccionesPerfil = [
  { id: 'habilidades', etiqueta: 'skills' },
  { id: 'formacion', etiqueta: 'education' }
]

export default function BarraNavegacion() {
  usarIdioma()
  const location = useLocation()
  const [idActivo, setIdActivo] = useState('inicio')
  const [menuAbierto, setMenuAbierto] = useState(false)
  const progresoRef = useRef(null)
  const esPerfilGeneral = location.pathname === '/perfil-general'
  const esDetalleProyecto = /^\/proyecto\/[^/]+\/?$/.test(location.pathname)

  useEffect(() => {
    let frame = null
    setMenuAbierto(false)
    const seccionesActivas = esPerfilGeneral ? seccionesPerfil : seccionesInicio
    const actualizar = () => {
      frame = null
      const distancia = document.documentElement.scrollHeight - window.innerHeight
      const progreso = distancia > 0 ? Math.min(1, Math.max(0, window.scrollY / distancia)) : 0
      progresoRef.current?.style.setProperty('transform', `scaleX(${progreso})`)
      if (esDetalleProyecto) return

      const elementos = seccionesActivas.map(({ id }) => document.getElementById(id)).filter(Boolean)
      let activo = elementos[0]?.id ?? (esPerfilGeneral ? 'habilidades' : 'proyectos')
      elementos.forEach((elemento) => {
        if (elemento.getBoundingClientRect().top <= Math.min(window.innerHeight * 0.38, 320)) activo = elemento.id
      })
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) activo = elementos.at(-1)?.id ?? activo
      setIdActivo((actual) => actual === activo ? actual : activo)
    }
    const solicitar = () => {
      if (frame === null) frame = requestAnimationFrame(actualizar)
    }
    window.addEventListener('scroll', solicitar, { passive: true })
    window.addEventListener('resize', solicitar)
    solicitar()
    return () => {
      window.removeEventListener('scroll', solicitar)
      window.removeEventListener('resize', solicitar)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [location.pathname, esPerfilGeneral, esDetalleProyecto])

  const irASeccion = (id) => {
    setIdActivo(id)
    setMenuAbierto(false)
    if (esPerfilGeneral && (id === 'habilidades' || id === 'formacion')) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    if (location.pathname !== '/') {
      solicitarTransicionPerfil(`/#${id}`)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const seccionesContextuales = esPerfilGeneral ? seccionesPerfil : seccionesInicio

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 mt-4">
        <nav className={`nav-principal relative flex items-center justify-between rounded-full border px-3 sm:px-5 py-2.5 sm:py-3 ${esPerfilGeneral ? 'nav-principal--claro bg-paper shadow-none' : 'bg-ink border-line'}`}>
          <span ref={progresoRef} className="nav-scroll-progress" aria-hidden="true" />
          <button type="button" className={`font-display text-xs sm:text-sm font-semibold tracking-tight shrink-0 whitespace-nowrap ${esPerfilGeneral ? 'text-ink' : 'text-paper'}`} onClick={(event) => {
            event.preventDefault()
            if (esPerfilGeneral) solicitarTransicionPerfil('/')
            else irASeccion('inicio')
          }}>
            MEGG<span className={esPerfilGeneral ? 'text-gris' : 'text-muted'}>/dev</span>
          </button>
          <ul className="hidden xl:flex items-center gap-1 min-w-0 whitespace-nowrap">
            {esDetalleProyecto ? (
              <li>
                <button
                  type="button"
                  className={`nav-vista relative block px-3 py-2 font-mono text-xs tracking-wide rounded-full transition-colors duration-300 ${esPerfilGeneral ? 'nav-link--claro' : 'text-muted hover:text-paper'}`}
                  onClick={() => solicitarTransicionPerfil('/')}
                >
                  {t('nav.backHome')}
                </button>
              </li>
            ) : (
              <>
              <li>
                <Link
                  to="/"
                  onClick={(event) => {
                    event.preventDefault()
                    if (esPerfilGeneral) solicitarTransicionPerfil('/')
                    else irASeccion('inicio')
                  }}
                  className={`nav-vista relative block px-3 py-2 font-mono text-xs tracking-wide rounded-full transition-colors duration-300 ${location.pathname === '/' ? (esPerfilGeneral ? 'text-ink' : 'text-ink') : (esPerfilGeneral ? 'nav-link--claro' : 'text-muted hover:text-paper')}`}
                >
                  {location.pathname === '/' && <span className="nav-pill absolute inset-0 rounded-full bg-paper -z-10" />}
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link
                  to="/perfil-general"
                  onClick={(event) => {
                    event.preventDefault()
                    if (!esPerfilGeneral) solicitarTransicionPerfil('/perfil-general')
                  }}
                  className={`nav-vista relative block px-3 py-2 font-mono text-xs tracking-wide rounded-full transition-colors duration-300 ${location.pathname === '/perfil-general' ? (esPerfilGeneral ? 'nav-pill-link-claro' : 'text-ink') : (esPerfilGeneral ? 'nav-link--claro' : 'text-muted hover:text-paper')}`}
                >
                  {location.pathname === '/perfil-general' && <span className={`nav-pill absolute inset-0 rounded-full -z-10 ${esPerfilGeneral ? 'bg-ink' : 'bg-paper'}`} />}
                  {t('nav.generalProfile')}
                </Link>
              </li>
              <li className="nav-context-divider" aria-hidden="true" />
              {seccionesContextuales.map((seccion) => (
                <li key={seccion.id}>
                  <button type="button" className={`nav-link relative px-3 py-2 font-mono text-[11px] tracking-wide rounded-full transition-colors duration-300 ${esPerfilGeneral ? (idActivo === seccion.id ? 'text-ink bg-pizarra/20' : 'nav-link--claro') : (idActivo === seccion.id ? 'text-ink' : 'text-muted hover:text-paper')}`} onClick={() => irASeccion(seccion.id)}>
                    {idActivo === seccion.id && !esPerfilGeneral && <span className="nav-pill absolute inset-0 rounded-full bg-paper -z-10" />}
                    {t(`nav.${seccion.etiqueta}`)}
                  </button>
                </li>
              ))}
              </>
            )}
          </ul>
          <RelojNavegacion claro={esPerfilGeneral} />
          <div className="nav-controls flex shrink-0 items-center gap-2">
            <SelectorIdioma claro={esPerfilGeneral} />
            <button type="button" className={`xl:hidden inline-flex items-center justify-center w-10 h-10 transition-colors ${esPerfilGeneral ? 'text-ink hover:text-pizarra' : 'text-muted hover:text-paper'}`} aria-label={menuAbierto ? t('nav.close') : t('nav.open')} onClick={() => setMenuAbierto((valor) => !valor)}>
              {menuAbierto ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>
        {menuAbierto && (
          <div className={`xl:hidden mt-2 p-2 flex flex-col gap-1 fade-in rounded-xl border ${esPerfilGeneral ? 'bg-paper border-pizarra' : 'panel border-line'}`}>
            {esDetalleProyecto ? (
              <button
                type="button"
                className="text-left px-4 py-2.5 font-mono text-xs rounded-lg text-muted"
                onClick={() => {
                  setMenuAbierto(false)
                  solicitarTransicionPerfil('/')
                }}
              >
                {t('nav.backHome')}
              </button>
            ) : (
              <>
            <Link
              to="/"
              className={`text-left px-4 py-2.5 font-mono text-xs rounded-lg ${location.pathname === '/' ? (esPerfilGeneral ? 'text-ink bg-pizarra/20' : 'text-ink bg-paper') : (esPerfilGeneral ? 'text-ink' : 'text-muted')}`}
              onClick={() => setMenuAbierto(false)}
            >
              {t('nav.home')}
            </Link>
            <Link
              to="/perfil-general"
              className={`text-left px-4 py-2.5 font-mono text-xs rounded-lg ${esPerfilGeneral ? 'text-paper bg-ink' : 'text-muted'}`}
              onClick={(event) => {
                event.preventDefault()
                setMenuAbierto(false)
                if (!esPerfilGeneral) solicitarTransicionPerfil('/perfil-general')
              }}
            >
              {t('nav.generalProfile')}
            </Link>
            <div className="nav-context-divider-mobile" aria-hidden="true" />
            {seccionesContextuales.map((seccion) => (
              <button key={seccion.id} type="button" className={`text-left px-4 py-2.5 font-mono text-xs rounded-lg ${esPerfilGeneral ? (idActivo === seccion.id ? 'text-paper bg-ink' : 'text-ink') : (location.pathname === '/' && idActivo === seccion.id ? 'text-ink bg-paper' : 'text-muted')}`} onClick={() => irASeccion(seccion.id)}>
                {t(`nav.${seccion.etiqueta}`)}
              </button>
            ))}
              </>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
