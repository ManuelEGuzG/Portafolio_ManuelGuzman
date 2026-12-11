import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import Aplicacion from './Aplicacion.jsx'
import './recursos/estilos.css'

createRoot(document.getElementById('app')).render(
  <StrictMode>
    <BrowserRouter>
      <Aplicacion />
    </BrowserRouter>
  </StrictMode>
)
