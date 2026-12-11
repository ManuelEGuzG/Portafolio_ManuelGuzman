import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, FileText, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Revelar from '@/componentes/Revelar.jsx'
import AccordionGallery from '@/componentes/AccordionGallery.jsx'
import ScrollExpand from '@/componentes/ScrollExpand.jsx'
import { proyectos } from '@/datos/proyectos.js'
import { proyectoLocalizado, t, tecnologiaLocalizada, usarIdioma } from '@/composables/usarIdioma.js'

export default function PaginaProyecto() {
  const idioma = usarIdioma()
  const { id } = useParams()
  const indice = proyectos.findIndex((proyecto) => proyecto.id === id)
  const proyecto = indice >= 0 ? proyectos[indice] : null
  const traducido = useMemo(() => proyecto ? proyectoLocalizado(proyecto) : null, [proyecto, idioma])
  const anterior = useMemo(() => indice > 0 ? proyectos[indice - 1] : null, [indice])
  const siguiente = useMemo(() => indice >= 0 && indice < proyectos.length - 1 ? proyectos[indice + 1] : null, [indice])
  const [imagenModal, setImagenModal] = useState(null)
  const [indiceImagen, setIndiceImagen] = useState(0)
  const imagenesGaleria = useMemo(() => traducido?.imagenes.map((imagen, index) => ({
    image: imagen,
    label: t('detail.screenshot', { number: index + 1 }),
    alt: t('detail.screenshot', { number: index + 1 })
  })) ?? [], [traducido, idioma])

  useEffect(() => {
    if (!imagenModal) return
    const overflowAnterior = document.body.style.overflow
    const cerrarConEscape = (evento) => {
      if (evento.key === 'Escape') setImagenModal(null)
    }
    window.addEventListener('keydown', cerrarConEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', cerrarConEscape)
      document.body.style.overflow = overflowAnterior
    }
  }, [imagenModal])

  const abrirImagen = useCallback((indiceSeleccionado) => {
    const imagen = traducido?.imagenes[indiceSeleccionado]
    if (!imagen) return
    setIndiceImagen(indiceSeleccionado)
    setImagenModal(imagen)
  }, [traducido])

  const cambiarImagen = useCallback((direccion) => {
    if (!traducido?.imagenes.length) return
    const siguienteIndice = (indiceImagen + direccion + traducido.imagenes.length) % traducido.imagenes.length
    setIndiceImagen(siguienteIndice)
    setImagenModal(traducido.imagenes[siguienteIndice])
  }, [indiceImagen, traducido])

  if (!proyecto) {
    return (
      <div className="min-h-screen blueprint-bg flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
          <p className="blueprint-tag">404</p><h1 className="font-display text-2xl sm:text-3xl mt-3">{t('detail.notFound')}</h1><p className="text-muted mt-2">{t('detail.missingProject')}</p>
          <Link to="/" className="btn-back mt-6"><span className="btn-back__icon"><ArrowLeft size={14} /></span>{t('back')}</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen blueprint-bg">
      <header className="relative z-[3]">
        <ScrollExpand
          src={traducido.imagenes[0]}
          alt={t('projects.preview', { title: traducido.titulo })}
          title={traducido.titulo}
          scrollHint={t('detail.scrollHint')}
          startWidth={54}
          startHeight={56}
          startRadius={22}
          endRadius={0}
          mediaZoom={1.18}
          scrollDistance={1.05}
          holdDistance={0.24}
          smoothing={0.09}
          initialBrightness={0.32}
          initialGrayscale={1}
          initialVeilOpacity={0.58}
          useWindowScroll
          className="project-scroll-expand"
        />
      </header>
      <main className="project-detail-content max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-20 grid sm:grid-cols-[1fr_260px] gap-x-10 gap-y-12">
        <div className="sm:col-span-2 flex flex-wrap gap-2" role="group" aria-label={t('projects.keyTechnologies')}>
          {traducido.tecnologias.map((tecnologia) => <span key={tecnologia} className="tag">{tecnologiaLocalizada(tecnologia)}</span>)}
        </div>
        <Revelar delay={80}><p className="blueprint-tag mb-3">{t('detail.description')}</p><p className="text-muted leading-relaxed text-base sm:text-lg">{traducido.descripcion}</p></Revelar>
        <Revelar delay={160} className="space-y-6">
          <div className="panel p-5"><p className="blueprint-tag mb-4">{t('detail.demo')}</p><div className="flex flex-col gap-3">
            {traducido.urlDemo ? <a href={traducido.urlDemo} target="_blank" rel="noopener" className="btn-primary justify-center w-full break-words text-center">{t('detail.viewDemo')}<ExternalLink size={15} /></a> : <p className="font-mono text-xs text-muted">{t('detail.noDemo')}</p>}
          </div></div>
          {traducido.documentos.length > 0 && <div className="panel p-5"><p className="blueprint-tag mb-4">{t('detail.documents')}</p><ul className="space-y-2.5">{traducido.documentos.map((documento) => <li key={documento.url}><a href={documento.url} target="_blank" rel="noopener" className="flex items-center gap-2 font-mono text-xs text-paper hover:text-signal transition-colors duration-300"><FileText size={14} />{documento.titulo}</a></li>)}</ul></div>}
        </Revelar>
        {traducido.imagenes.length > 0 && (
          <Revelar className="py-4 sm:py-6 sm:col-span-2">
            <p className="blueprint-tag mb-6">{t('detail.gallery', { count: traducido.imagenes.length })}</p>
            {traducido.imagenes.length === 1 ? (
              <button type="button" onClick={() => abrirImagen(0)} className="group relative block w-full aspect-video overflow-hidden rounded-lg border border-line bg-ink text-left">
                <img src={traducido.imagenes[0]} alt={t('detail.screenshot', { number: 1 })} loading="lazy" decoding="async" className="w-full h-full object-contain" />
                <span className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-ink to-transparent p-3 flex justify-end text-xs font-mono text-paper"><span className="text-signal text-[10px]">{t('detail.enlarge')}</span></span>
              </button>
            ) : (
              <AccordionGallery
                items={imagenesGaleria}
                defaultIndex={Math.min(0, imagenesGaleria.length - 1)}
                height={420}
                expandRatio={0.52}
                trigger="hover"
                grayscale={true}
                showLabels={true}
                parallax={0.5}
                tilt={8}
                overlayColor="#050505"
                accentColor="#F2F2F2"
                textColor="#F2F2F2"
                onItemSelect={abrirImagen}
              />
            )}
          </Revelar>
        )}
      </main>
      {(anterior || siguiente) && (
        <nav className="border-t border-line max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 items-start gap-4 font-mono text-xs">
          {anterior ? <Link to={`/proyecto/${anterior.id}`} className="text-muted hover:text-signal transition-colors duration-300 min-w-0"><span className="inline-flex items-start gap-1.5 max-w-full break-words"><ArrowLeft className="shrink-0 mt-0.5" size={14} />{proyectoLocalizado(anterior).titulo}</span></Link> : <span />}
          {siguiente ? <Link to={`/proyecto/${siguiente.id}`} className="text-muted hover:text-signal transition-colors duration-300 min-w-0 text-right"><span className="inline-flex items-start justify-end gap-1.5 max-w-full break-words">{proyectoLocalizado(siguiente).titulo}<ArrowRight className="shrink-0 mt-0.5" size={14} /></span></Link> : <span />}
        </nav>
      )}
      {imagenModal && (
        <div className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true" onClick={() => setImagenModal(null)}>
          <div className="relative max-w-5xl w-full max-h-[90vh] flex items-center justify-center" onClick={(evento) => evento.stopPropagation()}>
            <button className="absolute -top-10 right-0 text-paper hover:text-signal p-2 transition-colors" onClick={() => setImagenModal(null)} aria-label={t('detail.closePreview')}><X size={24} /></button>
            {traducido.imagenes.length > 1 && <button type="button" className="absolute left-2 sm:-left-12 z-10 rounded-full bg-ink/90 p-2 text-paper" aria-label={t('detail.previousImage')} onClick={() => cambiarImagen(-1)}><ChevronLeft /></button>}
            <img src={imagenModal} alt={t('detail.enlarged')} decoding="async" className="max-w-full max-h-[85vh] object-contain rounded border border-line" />
            {traducido.imagenes.length > 1 && <button type="button" className="absolute right-2 sm:-right-12 z-10 rounded-full bg-ink/90 p-2 text-paper" aria-label={t('detail.nextImage')} onClick={() => cambiarImagen(1)}><ChevronRight /></button>}
          </div>
        </div>
      )}
    </div>
  )
}
