import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { useEffect, useRef } from 'react'
import ReactTarjetaLanyard from './ReactTarjetaLanyard.jsx'

export default function TarjetaLanyard() {
  const contenedor = useRef(null)

  useEffect(() => {
    const root = createRoot(contenedor.current)
    root.render(createElement(ReactTarjetaLanyard, {
      frontImage: '/Imagenes/mifoto.jpeg',
      backImage: null,
      imageFit: 'cover',
      cardColor: '#F2F2F2',
      orientation: 'portrait',
      finish: 'matte',
      cornerRadius: 0.34,
      size: 0.62,
      anchor: 'center',
      strapLength: 0.02,
      strapColor: '#050505',
      strapWidth: 0.82,
      metal: 'silver',
      gravity: 1,
      damping: 0.58,
      elasticity: 0.48,
      breeze: 0.28,
      interactive: true,
      intro: true,
      className: 'lanyard-react-mount'
    }))
    return () => root.unmount()
  }, [])

  return <div ref={contenedor} className="lanyard-react-host" />
}
