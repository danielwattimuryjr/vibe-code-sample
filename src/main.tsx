import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AppProviders } from './app/providers/AppProviders.tsx'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Elemen akar aplikasi tidak ditemukan.')
}

createRoot(rootElement).render(
  <StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </StrictMode>,
)
