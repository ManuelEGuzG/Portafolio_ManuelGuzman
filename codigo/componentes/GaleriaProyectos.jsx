import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { X } from 'lucide-react'
import {
  BookOpen01Icon,
  BriefcaseBusinessIcon,
  CodeIcon,
  Database01Icon,
  FilterIcon,
  Layers01Icon,
  UserGroupIcon,
  Wrench01Icon
} from '@hugeicons/core-free-icons'
import { proyectos, tiposDeProyecto } from '@/datos/proyectos.js'
import { gruposTecnicos } from '@/datos/tecnologias.js'
import { proyectoLocalizado, t, tiposDeProyectoLocalizados, tecnologiaLocalizada, usarIdioma } from '@/composables/usarIdioma.js'
import Revelar from './Revelar.jsx'
import ChromaGrid from './ChromaGrid.jsx'
import BranchedMenu from './BranchedMenu.jsx'

const acentosPorTipo = {
  academico: '#A8A8A8',
  cliente: '#F2F2F2',
  personal: '#3D3D3D'
}

const prioridadProyectos = { p6: 0, p5: 1, p1: 2 }

const iconosPorTipo = {
  academico: BookOpen01Icon,
  cliente: BriefcaseBusinessIcon,
  personal: UserGroupIcon
}

const iconosPorGrupo = {
  0: CodeIcon,
  1: Database01Icon,
  2: Layers01Icon,
  3: Wrench01Icon
}

export default function GaleriaProyectos() {
  const idioma = usarIdioma()
  const [tecnologiaActiva, setTecnologiaActiva] = useState(null)
  const [tipoActivo, setTipoActivo] = useState(null)
  const scrollAntesDeFiltrar = useRef(null)

  const disponibles = useMemo(() => [...new Set(proyectos.flatMap((proyecto) => proyecto.tecnologias))], [])
  const grupos = useMemo(() => gruposTecnicos.map((grupo) => {
    const normalizar = (valor) => valor.toLocaleLowerCase()
    return {
      ...grupo,
      tecnologias: disponibles
        .filter((valor) => grupo.tecnologias.some((item) => normalizar(item) === normalizar(valor)))
        .sort((a, b) => a.localeCompare(b, idioma))
    }
  }).filter((grupo) => grupo.tecnologias.length), [disponibles, idioma])

  const filtrados = useMemo(() => proyectos.filter((proyecto) => {
    const coincideTecnologia = !tecnologiaActiva || proyecto.tecnologias.includes(tecnologiaActiva)
    const coincideTipo = !tipoActivo || proyecto.tipo === tipoActivo
    return coincideTecnologia && coincideTipo
  }).sort((a, b) => (
    (prioridadProyectos[a.id] ?? 3) - (prioridadProyectos[b.id] ?? 3) ||
    proyectos.indexOf(a) - proyectos.indexOf(b)
  )), [tecnologiaActiva, tipoActivo])

  const seleccionarFiltro = (valor) => {
    scrollAntesDeFiltrar.current = window.scrollY
    if (valor === 'all') {
      setTecnologiaActiva(null)
      setTipoActivo(null)
      return
    }

    if (valor.startsWith('category:')) {
      const tipo = valor.slice('category:'.length)
      setTipoActivo((actual) => actual === tipo ? null : tipo)
    }
    if (valor.startsWith('technology:')) {
      const tecnologia = valor.slice('technology:'.length)
      setTecnologiaActiva((actual) => actual === tecnologia ? null : tecnologia)
    }
  }

  useLayoutEffect(() => {
    if (scrollAntesDeFiltrar.current === null) return
    window.scrollTo({ top: scrollAntesDeFiltrar.current, behavior: 'auto' })
    scrollAntesDeFiltrar.current = null
  }, [tecnologiaActiva, tipoActivo])

  const reiniciar = () => {
    scrollAntesDeFiltrar.current = window.scrollY
    setTecnologiaActiva(null)
    setTipoActivo(null)
  }

  const tipos = useMemo(() => tiposDeProyectoLocalizados(tiposDeProyecto), [idioma])
  const menuItems = useMemo(() => [
    {
      label: t('filters.category'),
      children: [
        { value: 'all', label: t('filters.all'), icon: FilterIcon },
        ...tipos.map((tipo) => ({
          value: `category:${tipo.value}`,
          label: tipo.label,
          icon: iconosPorTipo[tipo.value]
        }))
      ]
    },
    { kind: 'label', id: 'technology-heading', label: t('filters.technology') },
    ...grupos.map((grupo) => ({
      label: t(`about.skills.${grupo.indiceEtiqueta}`),
      children: grupo.tecnologias.map((tecnologia) => ({
        value: `technology:${tecnologia}`,
        label: tecnologiaLocalizada(tecnologia),
        icon: iconosPorGrupo[grupo.indiceEtiqueta] ?? CodeIcon
      }))
    }))
  ], [grupos, idioma, tipos])

  const valoresActivos = useMemo(() => {
    const valores = []
    if (tipoActivo) valores.push(`category:${tipoActivo}`)
    if (tecnologiaActiva) valores.push(`technology:${tecnologiaActiva}`)
    return valores.length ? valores : ['all']
  }, [tecnologiaActiva, tipoActivo])
  const valorActivo = tecnologiaActiva
    ? `technology:${tecnologiaActiva}`
    : tipoActivo
      ? `category:${tipoActivo}`
      : 'all'

  const items = useMemo(() => filtrados.map((proyecto) => {
    const localizado = proyectoLocalizado(proyecto)
    const categoria = tipos.find((tipo) => tipo.value === proyecto.tipo)?.label
    const tecnologias = localizado.tecnologias
      .slice(0, 2)
      .map(tecnologiaLocalizada)
      .join(' · ')

    return {
      id: proyecto.id,
      url: `/proyecto/${proyecto.id}`,
      image: proyecto.imagenes[0],
      alt: localizado.titulo,
      title: localizado.titulo,
      subtitle: [categoria, tecnologias].filter(Boolean).join(' · '),
      accent: acentosPorTipo[proyecto.tipo] ?? '#A8A8A8'
    }
  }), [filtrados, idioma, tipos])

  return (
    <section id="proyectos" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 scroll-mt-16">
      <Revelar>
        <p className="blueprint-tag">{t('section')} 02</p>
        <h2 className="font-display font-semibold text-3xl sm:text-4xl mt-3 text-paper">{t('projects.section')}</h2>
        <p className="text-muted mt-3 max-w-lg">{t('projects.intro')}</p>
      </Revelar>
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 mt-9">
        <div className="projects-filter-panel panel p-5 sm:p-6 lg:sticky lg:top-24 lg:mt-8 lg:self-start">
          <h3 className="projects-filter-panel__title">{t('filters.title')}</h3>
          <div className="projects-filter-panel__rule" aria-hidden="true" />
          <BranchedMenu
            items={menuItems}
            defaultOpen={[0]}
            defaultActive="all"
            activeValue={valorActivo}
            activeValues={valoresActivos}
            onSelect={seleccionarFiltro}
            ariaLabel={t('filters.title')}
            color="#F2F2F2"
            accentColor="#F2F2F2"
            lineColor="#3D3D3D"
            width={220}
            rowHeight={34}
            indent={44}
            trunk={13}
            radius={8}
            lineWidth={1.4}
            fontSize={12}
            drawDuration={360}
            foldDuration={280}
            className="projects-filter-menu"
          />
          {(tecnologiaActiva || tipoActivo) && (
            <button type="button" className="projects-filter-clear" onClick={reiniciar}>
              <X size={13} aria-hidden="true" />
              {t('filters.clear')}
            </button>
          )}
        </div>
        <div>
          <p className="font-mono text-xs text-muted mb-4">{t('projects.found', { count: filtrados.length })}</p>
          {filtrados.length ? (
            <Revelar delay={160}>
              <ChromaGrid
                items={items}
                theme="dark"
                columns={2}
                minCardWidth={220}
                gap={18}
                radius={155}
                reveal="spotlight"
                grayscale={1}
                dim={0.15}
                glow={0.32}
                borderGlow={0.45}
                aspectRatio="4 / 3"
                cardRadius={14}
              />
            </Revelar>
          ) : <div className="panel p-10 text-center font-mono text-sm text-muted">{t('projects.none')}</div>}
        </div>
      </div>
    </section>
  )
}
