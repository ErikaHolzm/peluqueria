import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import axios from 'axios'

// Dirección del backend: en la demo sale de VITE_API_URL (Vercel); en local, el backend en el puerto 3001.
axios.defaults.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
