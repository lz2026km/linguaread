import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ErrorBoundary } from './components/ui/ErrorBoundary.tsx'
import './index.css'
import { i18nReady } from './i18n'
import App from './App.tsx'
import { registerSW } from './services/pwa'
import { installMockBackend } from './services/mockBackend'

// Local demo backend: answers `/api/*` requests without a server. It is a demo
// convenience, not a production dependency: it only installs in dev, or in a
// built app that explicitly opts in with VITE_ENABLE_MOCK_BACKEND=true.
const mockBackendDisabled = import.meta.env.VITE_DISABLE_MOCK_BACKEND === 'true'
const mockBackendOptIn = import.meta.env.VITE_ENABLE_MOCK_BACKEND === 'true'
if (!mockBackendDisabled && (import.meta.env.DEV || mockBackendOptIn)) {
  installMockBackend()
}

void i18nReady
  .catch(() => undefined)
  .then(() => {
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </StrictMode>,
    )
  })

if (import.meta.env.PROD) {
  registerSW()
}
