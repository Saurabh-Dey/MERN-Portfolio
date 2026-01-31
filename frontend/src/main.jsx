import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext' // Assuming AuthProvider isn't wrapped in App.jsx yet either, checking App.jsx next might be needed but main is safer for global context

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
        <ThemeProvider>
            <App />
        </ThemeProvider>
    </AuthProvider>
  </StrictMode>,
)
