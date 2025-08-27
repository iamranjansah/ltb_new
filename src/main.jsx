import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {CalendlyProvider} from "@/context/CalendlyContext.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <CalendlyProvider>
        <App />
      </CalendlyProvider>
  </StrictMode>,
)
