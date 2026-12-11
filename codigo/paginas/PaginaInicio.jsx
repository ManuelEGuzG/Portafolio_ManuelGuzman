import { lazy, Suspense, useMemo, useState } from 'react'
import BotonMagnetico from '@/componentes/BotonMagnetico.jsx'
import Folder from '@/componentes/Folder.jsx'
import Revelar from '@/componentes/Revelar.jsx'
import GaleriaProyectos from '@/componentes/GaleriaProyectos.jsx'
import TechText from '@/componentes/TechText.jsx'
import { ArrowDown, Code2, Download, Link2, Mail, MapPin } from 'lucide-react'
import { perfil } from '@/datos/perfil.js'
import { gruposTecnicos } from '@/datos/tecnologias.js'
import { perfilLocalizado, t, tecnologiaLocalizada, usarIdioma } from '@/composables/usarIdioma.js'

const TarjetaLanyard = lazy(() => import('@/componentes/TarjetaLanyard.jsx'))

const logos = [
  ['PHP', 'php-original'], ['JavaScript', 'javascript-original'], ['Python', 'python-original'], ['Java', 'java-original'],
  ['C#', 'csharp-original'], ['HTML5', 'html5-original'], ['CSS3', 'css3-original'], ['MySQL', 'mysql-original'],
  ['PostgreSQL', 'postgresql-original'], ['SQL Server', 'microsoftsqlserver-plain'], ['MongoDB', 'mongodb-original'],
  ['Vue.js', 'vuejs-original'], ['Laravel', 'laravel-original'], ['ASP.NET', 'dotnetcore-original'], ['Git', 'git-original'],
  ['Docker', 'docker-original'], ['Linux', 'linux-plain'], ['Windows', 'windows11-original'], ['Power BI', 'powerbi-original'],
  ['Postman', 'postman-original'], ['Tailwind CSS', 'tailwindcss-original'], ['Android Studio', 'androidstudio-original']
]
const filasLogos = [logos, [...logos].reverse()].map((fila) => [...fila, ...fila])

const logosDeTecnologias = {
  PHP: 'php-original',
  JavaScript: 'javascript-original',
  Python: 'python-original',
  'C#': 'csharp-original',
  HTML5: 'html5-original',
  CSS3: 'css3-original',
  MySQL: 'mysql-original',
  PostgreSQL: 'postgresql-original',
  'Vue.js': 'vuejs-original',
  Laravel: 'laravel-original',
  'Laravel Reverb': 'laravel-original',
  'ASP.NET Core': 'dotnetcore-original',
  Git: 'git-original',
  Docker: 'docker-original',
  'Android Studio': 'androidstudio-original'
}

const monogramasDeTecnologias = {
  TypeScript: 'TS',
  SQLite: 'SQL',
  Ionic: 'IO',
  'Web API': 'API',
  VoIP: 'IP',
  Webmin: 'WM',
  'Máquinas virtuales': 'VM'
}

const coloresDeTecnologias = {
  TypeScript: '#3178C6',
  SQLite: '#003B57',
  Ionic: '#3880FF',
  'Web API': '#3D3D3D',
  VoIP: '#3D3D3D',
  Webmin: '#1976D2',
  'Máquinas virtuales': '#3D3D3D'
}

function LogoReact() {
  return (
    <svg className="skills-folder-page__react-logo" viewBox="0 0 32 32" aria-hidden="true">
      <ellipse cx="16" cy="16" rx="13" ry="5" fill="none" />
      <ellipse cx="16" cy="16" rx="13" ry="5" fill="none" transform="rotate(60 16 16)" />
      <ellipse cx="16" cy="16" rx="13" ry="5" fill="none" transform="rotate(120 16 16)" />
      <circle cx="16" cy="16" r="2.2" />
    </svg>
  )
}

function IconoTecnologia({ nombre }) {
  const logo = logosDeTecnologias[nombre]

  if (nombre === 'React') return <LogoReact />
  if (logo) {
    return (
      <img
        className="skills-folder-page__logo"
        src={`/Imagenes/tecnologias/${logo}.svg`}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
      />
    )
  }

  return (
    <span
      className="skills-folder-page__monogram"
      style={{ '--skills-logo-color': coloresDeTecnologias[nombre] || '#3D3D3D' }}
      aria-hidden="true"
    >
      {monogramasDeTecnologias[nombre] || nombre.slice(0, 2).toUpperCase()}
    </span>
  )
}

function CarpetaTecnologias({ categoria, tecnologias }) {
  const [abierta, setAbierta] = useState(false)
  const items = useMemo(() => [{
    content: (
      <ul
        className="skills-folder-page"
        aria-label={tecnologias.map(tecnologiaLocalizada).join(', ')}
        aria-hidden={!abierta}
      >
        {tecnologias.map((tecnologia) => (
          <li className="skills-folder-page__item" key={tecnologia}>
            <IconoTecnologia nombre={tecnologia} />
            <span>{tecnologiaLocalizada(tecnologia)}</span>
          </li>
        ))}
      </ul>
    )
  }], [abierta, tecnologias])

  return (
    <div className={`skills-folder${abierta ? ' skills-folder--open' : ''}`}>
      <Folder
        label={categoria}
        items={items}
        color="#1B1B1B"
        paperColor="#F2F2F2"
        tabPosition="left"
        layout="row"
        size={1.08}
        open={abierta}
        onOpenChange={setAbierta}
        draggable={false}
        zoomOnClick={false}
        peek={false}
        intro={false}
        tilt={0}
        bounce={0}
        speed={1.1}
        theme="dark"
      />
    </div>
  )
}

export default function PaginaInicio() {
  const idioma = usarIdioma()
  const perfilTraducido = useMemo(() => perfilLocalizado(perfil), [idioma])

  const habilidades = useMemo(() => gruposTecnicos.map((grupo) => ({
    categoria: t(`about.skills.${grupo.indiceEtiqueta}`),
    tecnologias: grupo.tecnologias
  })), [idioma])

  return (
    <div className="min-h-screen">
      <main>
        <section id="inicio" className="relative blueprint-bg scroll-mt-16">
          <div className="relative z-[1] max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-16 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
            <div>
              <p className="blueprint-tag fade-in">{t('hero.label')}</p>
              <h1 className="hero-name mt-4" aria-label="Manuel Esteban Guzmán Gómez">
                <span className="sr-only">Manuel Esteban Guzmán Gómez</span>
                <span className="hero-name__visual" aria-hidden="true">
                  <TechText
                    text="Manuel Esteban Guzmán Gómez"
                    textLines={['Manuel Esteban', 'Guzmán Gómez']}
                    lineGap={4}
                    speed={0.22}
                    fontWeight={700}
                    fontSize={72}
                    letterSpacing={-0.045}
                    align="left"
                    color="#F2F2F2"
                    accentColor="#A8A8A8"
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
                    className="hero-name__line"
                  />
                </span>
              </h1>
              <p className="font-mono text-signal text-sm sm:text-base tracking-wide mt-4">{perfilTraducido.rol}</p>
              <p className="text-muted mt-5 max-w-xl leading-relaxed">{perfilTraducido.biografia}</p>
              <div className="mt-9 flex flex-wrap gap-4">
                <BotonMagnetico href={perfilTraducido.urlCv} download className="btn-primary"><Download size={16} />{t('hero.downloadCv')}</BotonMagnetico>
                <BotonMagnetico href={perfilTraducido.urlGithub} target="_blank" rel="noopener" className="btn-ghost"><Code2 size={16} />GitHub</BotonMagnetico>
                <BotonMagnetico href={perfilTraducido.urlLinkedin} target="_blank" rel="noopener" className="btn-ghost"><Link2 size={16} />LinkedIn</BotonMagnetico>
              </div>
              <button type="button" className="mt-9 flex items-center gap-2 text-muted font-mono text-[10px] tracking-widest hover:text-signal transition-colors duration-300" onClick={() => document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })}>
                {t('hero.viewProjects')}<span className="w-8 h-px bg-current" /><ArrowDown size={13} />
              </button>
            </div>
            <Revelar delay={150} className="relative z-10 min-w-0"><Suspense fallback={<div className="lanyard-react-host" />}><TarjetaLanyard /></Suspense></Revelar>
          </div>
        </section>

        <GaleriaProyectos />

        <section id="sobre-mi" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 scroll-mt-16">
          <Revelar>
            <p className="blueprint-tag">{t('section')} 03</p>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl mt-3 text-paper">{t('about.title')}</h2>
            <p className="text-muted mt-4 max-w-2xl leading-relaxed">{t('about.description')}</p>
          </Revelar>
          <div className="skills-folders mt-20">
            {habilidades.map((grupo) => (
              <CarpetaTecnologias key={grupo.categoria} categoria={grupo.categoria} tecnologias={grupo.tecnologias} />
            ))}
          </div>
        </section>

        <section id="contacto" className="relative overflow-hidden blueprint-bg scroll-mt-16">
          <Revelar className="relative max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
            <p className="blueprint-tag justify-center inline-flex">{t('section')} 04</p>
            <h2 className="font-display font-semibold text-3xl sm:text-5xl mt-4 leading-tight" dangerouslySetInnerHTML={{ __html: t('contact.title') }} />
            <p className="text-muted mt-5 max-w-xl mx-auto">{t('contact.description')}</p>
            {perfil.ubicacion && <p className="inline-flex items-center gap-2 font-mono text-xs text-muted mt-6"><MapPin size={14} />{perfil.ubicacion}</p>}
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <BotonMagnetico href={`mailto:${perfil.correo}`} className="btn-primary"><Mail size={16} />{perfil.correo}</BotonMagnetico>
              <BotonMagnetico href={perfil.urlGithub} target="_blank" rel="noopener" className="btn-ghost"><Code2 size={16} />GitHub</BotonMagnetico>
              <BotonMagnetico href={perfil.urlLinkedin} target="_blank" rel="noopener" className="btn-ghost"><Link2 size={16} />LinkedIn</BotonMagnetico>
            </div>
          </Revelar>
          <footer className="relative border-t border-line px-4 sm:px-6 py-6"><p className="text-center font-mono text-[11px] text-muted">© {new Date().getFullYear()} Manuel Guzmán — {t('footer')}</p></footer>
        </section>

        <section className="logos-tecnologias py-6 sm:py-8" aria-label={t('logos')}>
          <div className="logos-tecnologias__viewport">
            {filasLogos.map((fila, indiceFila) => (
              <div key={indiceFila} className={`logos-tecnologias__track ${indiceFila === 1 ? 'logos-tecnologias__track--reverse' : ''}`}>
                {fila.map(([nombre, icono], indice) => (
                  <div key={`${indiceFila}-${nombre}-${indice}`} className="logos-tecnologias__item"><img src={`/Imagenes/tecnologias/${icono}.svg`} alt="" aria-hidden="true" loading="eager" decoding="async" /><span>{tecnologiaLocalizada(nombre)}</span></div>
                ))}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
