import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import SelectorIdioma from './SelectorIdioma.jsx'
import { t, usarIdioma } from '@/composables/usarIdioma.js'

export default function BarraSimple() {
  usarIdioma()
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 mt-4 flex items-center justify-between gap-3">
        <Link to="/" className="font-mono text-xs tracking-widest text-signal rounded-full border border-line bg-ink/70 backdrop-blur-xl px-4 py-2.5">
          MEGG<span className="text-muted">.dev</span>
        </Link>
        <div className="flex items-center gap-2">
          <SelectorIdioma />
          <Link to="/" className="btn-back" aria-label={t('back')}>
            <span className="btn-back__icon"><ArrowLeft size={14} strokeWidth={1.8} aria-hidden="true" /></span>
            <span className="hidden sm:inline">{t('back')}</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
