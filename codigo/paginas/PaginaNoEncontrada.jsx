import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import Revelar from '@/componentes/Revelar.jsx'
import { t, usarIdioma } from '@/composables/usarIdioma.js'

export default function PaginaNoEncontrada() {
  usarIdioma()
  return (
    <div className="min-h-screen blueprint-bg flex flex-col">
      <Revelar className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <p className="blueprint-tag">404</p><h1 className="font-display text-2xl sm:text-3xl mt-3">{t('notFound.title')}</h1><p className="text-muted mt-2">{t('notFound.description')}</p>
        <Link to="/" className="btn-back mt-6" aria-label={t('back')}><span className="btn-back__icon"><ArrowLeft size={14} strokeWidth={1.8} /></span>{t('back')}</Link>
      </Revelar>
    </div>
  )
}
