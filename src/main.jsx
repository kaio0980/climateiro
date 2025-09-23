import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './services/App.jsx'
import './services/styles (1).css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
