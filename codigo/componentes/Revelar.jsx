import { useEffect, useRef } from 'react'

export default function Revelar({ children, delay = 0, className = '', id }) {
  const ref = useRef(null)

  useEffect(() => {
    const elemento = ref.current
    if (!elemento) return
    const observer = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        elemento.classList.add('reveal-visible')
        observer.unobserve(elemento)
      }
    }, { threshold: 0.12 })
    observer.observe(elemento)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} id={id} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}
