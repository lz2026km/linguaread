import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ErrorBoundary } from './components/ui/ErrorBoundary.tsx'
import './index.css'
import './i18n'
import App from './App.tsx'
import { registerSW } from './services/pwa'
import { installMockBackend } from './services/mockBackend'

// Local demo backend: answers `/api/*` requests (sync queue, push subscription,
// generic saves) without a server. Installed in dev and production previews so
// the offline pipeline behaves exactly like the shipped demo. Opt out with
// VITE_DISABLE_MOCK_BACKEND=true.
installMockBackend()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)

if (import.meta.env.PROD) {
  registerSW()
}
