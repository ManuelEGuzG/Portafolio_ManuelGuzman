import { useMemo } from 'react'
import {
  CarFront,
  Hammer,
  Music2,
  Pencil,
  PlugZap
} from 'lucide-react'
import Revelar from '@/componentes/Revelar.jsx'
import TechText from '@/componentes/TechText.jsx'
import { t, usarIdioma } from '@/composables/usarIdioma.js'

const iconosConocimiento = [
  { icono: Music2, cantidad: 5 },
  { icono: PlugZap, cantidad: 3 },
  { icono: Hammer, cantidad: 4 },
  { icono: Pencil, cantidad: 3 }
]

const licencias = ['carLicense', 'motorcycleLicense']

export default function PaginaPerfilGeneral() {
  const idioma = usarIdioma()
  const titulo = t('generalProfile.title')
  const conocimientos = useMemo(() => iconosConocimiento.map((grupo, indice) => ({
    titulo: t(`generalProfile.knowledge.${indice}.title`),
    descripcion: t(`generalProfile.knowledge.${indice}.description`),
    icono: grupo.icono,
    detalles: Array.from({ length: grupo.cantidad }, (_, detalle) =>
      t(`generalProfile.knowledge.${indice}.details.${detalle}`)
    )
  })), [idioma])
  const formacion = useMemo(() => [
    ['Universidad de Costa Rica', '2023 — 2027', true],
    ['Instituto de Guanacaste', '2020 — 2022', false],
    ['Instituto de Guanacaste', '2021 — 2022', false],
    ['Instituto Nacional de Aprendizaje', '2025', false],
    ['Instituto Técnico Nacional', '2026', false]
  ].map((estudio, indice) => ({
    titulo: t(`about.studies.${indice}`),
    lugar: estudio[0],
    periodo: estudio[1],
    actual: estudio[2]
  })), [idioma])

  return (
    <div className="perfil-general min-h-screen">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-32 pb-20">
        <Revelar className="perfil-general__entrance max-w-3xl" delay={120}>
          <p className="blueprint-tag">{t('generalProfile.label')}</p>
          <h1 className="perfil-general__title font-display mt-4" aria-label={titulo}>
            <span className="sr-only">{titulo}</span>
            <span className="perfil-general__title-visual" aria-hidden="true">
              <TechText
                text={titulo}
                lineGap={4}
                speed={0.22}
                fontWeight={700}
                fontSize={56}
                letterSpacing={-0.045}
                align="left"
                color="#050505"
                accentColor="#3D3D3D"
                reveal="letter"
                reach={180}
                dashLength={4}
                dashGap={2}
                specks={15}
                intro="none"
                clickKick
                sweep
                guides={false}
                labels={false}
                selection
                draggable
                className="perfil-general__title-line"
              />
            </span>
          </h1>
          <p className="text-muted mt-5 text-base sm:text-lg leading-relaxed">{t('generalProfile.intro')}</p>
        </Revelar>
        <Revelar id="habilidades" className="perfil-general__entrance mt-12 scroll-mt-28" delay={220}>
          <h2 className="font-display font-semibold text-xl sm:text-2xl text-paper">{t('generalProfile.knowledgeTitle')}</h2>
          <div className="grid sm:grid-cols-2 gap-4 mt-5">
            {conocimientos.map((item, indice) => {
              const TituloIcono = item.icono
              return (
                <Revelar key={item.titulo} delay={280 + indice * 90}>
                  <article className="panel h-full p-5 sm:p-6">
                    <h3 className="perfil-general__knowledge-title font-mono text-sm text-signal">
                      <TituloIcono size={16} aria-hidden="true" />
                      {item.titulo}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed mt-3">{item.descripcion}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {item.detalles.map((detalle, detalleIndice) => (
                        <span key={`${indice}-${detalleIndice}`} className="tag text-xs">{detalle}</span>
                      ))}
                    </div>
                  </article>
                </Revelar>
              )
            })}
            <Revelar delay={620}>
              <article className="panel h-full p-5 sm:p-6">
                <h3 className="perfil-general__knowledge-title font-mono text-sm text-signal">
                  <CarFront size={16} aria-hidden="true" />
                  {t('generalProfile.licensesTitle')}
                </h3>
                <div className="flex flex-wrap gap-2 mt-4">
                  {licencias.map((clave) => (
                    <span key={clave} className="tag">{t(`generalProfile.${clave}`)}</span>
                  ))}
                </div>
              </article>
            </Revelar>
          </div>
        </Revelar>
        <Revelar id="formacion" className="perfil-general__education mt-12 scroll-mt-28" delay={700}>
          <h2 className="font-display font-semibold text-2xl sm:text-3xl text-paper">{t('about.education')}</h2>
          <div className="perfil-general__education-divider" />
          <ol className="perfil-general__timeline">
            {formacion.map((estudio, indice) => {
              return (
                <li key={`education-${indice}`} className="perfil-general__timeline-item">
                  <span className={`perfil-general__timeline-node ${estudio.actual ? 'perfil-general__timeline-node--active' : ''}`} aria-hidden="true" />
                  <div className="perfil-general__timeline-copy">
                    <div className="perfil-general__timeline-heading">
                      <p>{estudio.titulo}</p>
                      <time>{estudio.periodo}</time>
                    </div>
                    <p className="perfil-general__timeline-place">{estudio.lugar}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </Revelar>
      </main>
    </div>
  )
}
