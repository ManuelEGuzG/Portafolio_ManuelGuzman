import { useRef } from 'react'

export default function BotonMagnetico({ children, className = '', ...props }) {
  const elemento = useRef(null)
  const mover = (evento) => {
    const rect = elemento.current.getBoundingClientRect()
    const x = evento.clientX - rect.left - rect.width / 2
    const y = evento.clientY - rect.top - rect.height / 2
    elemento.current.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`
  }

  return (
    <a ref={elemento} className={`transition-transform duration-200 ease-out ${className}`} onMouseMove={mover} onMouseLeave={() => { elemento.current.style.transform = 'translate(0, 0)' }} {...props}>
      {children}
    </a>
  )
}
