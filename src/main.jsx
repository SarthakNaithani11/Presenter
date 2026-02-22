import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { PresentationProvider } from './PresentationContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <PresentationProvider>
        <App />
      </PresentationProvider>
    </BrowserRouter>
  </StrictMode>,
)
