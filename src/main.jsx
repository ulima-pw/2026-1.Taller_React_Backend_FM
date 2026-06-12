import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import CRUDJugadoresPage from './pages/CRUDJugadoresPage'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <CRUDJugadoresPage />
  </StrictMode>,
)
