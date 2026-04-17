import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SalesOS from './SalesOS.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SalesOS />
  </StrictMode>,
)
