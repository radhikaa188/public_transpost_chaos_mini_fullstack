import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import TransportProvider from './context/TransportContext'
import { StrictMode } from 'react'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <TransportProvider>
          <App />
        </TransportProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
