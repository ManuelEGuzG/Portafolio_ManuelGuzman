import { lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { EVENTO_TRANSICION_PERFIL } from './componentes/transicionPerfil'
import BarraNavegacion from './componentes/BarraNavegacion.jsx'
import PantallaCarga from './componentes/PantallaCarga.jsx'
import Particles from './componentes/Particles.jsx'

const PaginaInicio = lazy(() => import('./paginas/PaginaInicio.jsx'))
const PaginaProyecto = lazy(() => import('./paginas/PaginaProyecto.jsx'))
const PaginaPerfilGeneral = lazy(() => import('./paginas/PaginaPerfilGeneral.jsx'))
const PaginaNoEncontrada = lazy(() => import('./paginas/PaginaNoEncontrada.jsx'))

const PARTICULAS_VISTAS_PRINCIPALES = {
  particleCount: 600,
  particleSpread: 10,
  speed: 0.07,
  particleBaseSize: 44,
  sizeRandomness: 0.7,
  shape: 'circle',
  glow: 0.28,
  twinkle: 0.18,
  depthOfField: 0,
  connections: false,
  moveParticlesOnHover: true,
  hoverEffect: 'parallax',
  particleHoverFactor: 0.35,
  hoverRadius: 120,
  clickBurst: true,
  drift: 'up',
  driftSpeed: 0.28,
  intro: true,
  opacity: 0.36
}

const PARTICULAS_DETALLE_PROYECTO = {
  ...PARTICULAS_VISTAS_PRINCIPALES,
  particleCount: 360,
  speed: 0.055,
  twinkle: 0.12,
  drift: 'none',
  opacity: 0.38
}

const PARTICULAS_CLARAS = ['#F2F2F2', '#A8A8A8']
const PARTICULAS_OSCURAS = ['#3D3D3D', '#1B1B1B']

function aplicarTemaRuta(pathname) {
  const tema = pathname === '/perfil-general' ? 'light' : 'dark'
  document.body.dataset.routeTheme = tema
  document.documentElement.dataset.routeTheme = tema
}

function desplazarInstantaneo(elemento) {
  const raiz = document.documentElement
  const desplazamientoAnterior = raiz.style.scrollBehavior
  raiz.style.scrollBehavior = 'auto'
  if (elemento) elemento.scrollIntoView({ behavior: 'auto', block: 'start' })
  else window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  raiz.style.scrollBehavior = desplazamientoAnterior
}

function ScrollTop() {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    const desplazar = () => {
      const elemento = hash ? document.querySelector(hash) : null
      if (hash && !elemento) return false
      desplazarInstantaneo(elemento)
      return true
    }

    if (desplazar()) return undefined
    const temporizador = window.setTimeout(desplazar, 120)
    return () => window.clearTimeout(temporizador)
  }, [pathname, hash])

  return null
}

function BarraProgreso() {
  const location = useLocation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
    const temporizador = window.setTimeout(() => setVisible(false), 350)
    return () => window.clearTimeout(temporizador)
  }, [location.pathname])

  return (
    <div className="fixed top-0 inset-x-0 z-[54] h-[2px] pointer-events-none">
      <div
        className={`h-full origin-left transition-transform ease-out ${location.pathname === '/perfil-general' ? 'bg-paper' : 'bg-signal'} ${visible ? 'duration-300' : 'duration-180'}`}
        style={{ transform: `scaleX(${visible ? 1 : 0})` }}
      />
    </div>
  )
}

function SincronizarNavegacion() {
  const location = useLocation()
  const navigate = useNavigate()

  useLayoutEffect(() => {
    aplicarTemaRuta(location.pathname)
  }, [location.pathname])

  useEffect(() => {
    const recibirSolicitud = (evento) => {
      const destino = evento.detail?.destino
      if (!destino || destino === `${location.pathname}${location.search}${location.hash}`) return
      navigate(destino)
    }
    window.addEventListener(EVENTO_TRANSICION_PERFIL, recibirSolicitud)
    return () => {
      window.removeEventListener(EVENTO_TRANSICION_PERFIL, recibirSolicitud)
    }
  }, [location.pathname, location.search, location.hash])

  return null
}

function RutasPortafolio() {
  const location = useLocation()

  return (
    <div key={location.pathname} className="route-page">
      <Routes>
        <Route path="/" element={<PaginaInicio />} />
        <Route path="/perfil-general" element={<PaginaPerfilGeneral />} />
        <Route path="/proyecto/:id" element={<PaginaProyecto />} />
        <Route path="/404" element={<PaginaNoEncontrada />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </div>
  )
}

export default function Aplicacion() {
  const [aplicacionVisible, setAplicacionVisible] = useState(false)
  const location = useLocation()
  const esPerfilGeneral = location.pathname === '/perfil-general'
  const esVistaPrincipal = location.pathname === '/' || esPerfilGeneral
  const configuracionParticulas = esVistaPrincipal
    ? PARTICULAS_VISTAS_PRINCIPALES
    : PARTICULAS_DETALLE_PROYECTO
  const [reduceMotion, setReduceMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [particlePixelRatio, setParticlePixelRatio] = useState(
    () => Math.min(window.devicePixelRatio || 1, 1.5)
  )
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    const updatePixelRatio = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      setParticlePixelRatio((current) => current === ratio ? current : ratio)
    }
    window.addEventListener('resize', updatePixelRatio, { passive: true })
    return () => window.removeEventListener('resize', updatePixelRatio)
  }, [])
  if (!aplicacionVisible) {
    return (
      <PantallaCarga
        duration={1050}
        soloUnaVezPorSesion
        onComplete={() => setAplicacionVisible(true)}
      />
    )
  }
  return (
    <>
      <Particles
        {...configuracionParticulas}
        particleColors={esPerfilGeneral ? PARTICULAS_OSCURAS : PARTICULAS_CLARAS}
        pixelRatio={particlePixelRatio}
        lightMode={false}
        paused={reduceMotion}
        disableRotation={reduceMotion}
        className="ambient-particles"
      />
      <div className="route-theme-backdrop" aria-hidden="true" />
      <SincronizarNavegacion />
      <ScrollTop />
      <BarraProgreso />
      <div className="textura-ruido" aria-hidden="true" />
      <Suspense fallback={<div className="min-h-screen" aria-label="Cargando" />}>
        <RutasPortafolio />
      </Suspense>
      <BarraNavegacion />
    </>
  )
}
