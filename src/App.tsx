import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import { SubscriptionProvider } from './context/SubscriptionContext';
import { ToastProvider } from './components/ui/Toast';
import PwaRuntime from './components/pwa/PwaRuntime';
import Layout from './components/Layout';
import RuntimeIntegrations from './components/analytics/RuntimeIntegrations';
import { LazyPage } from './routes/LazyPage';
import { routes } from './routes/routesConfig';
import { lazy, Suspense } from 'react';

const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      <p className="text-sm text-gray-500 dark:text-gray-400">加载中...</p>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <AuthProvider>
        <SubscriptionProvider>
          <AppProvider>
            <RuntimeIntegrations />
            <ToastProvider>
              <PwaRuntime />
              <Layout>
                <Suspense fallback={<LoadingFallback />}>
                  <Routes>
                    {routes.map(route => (
                      <Route
                        key={route.path}
                        path={route.path}
                        element={
                          <LazyPage>
                            <route.element />
                          </LazyPage>
                        }
                      />
                    ))}
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </Layout>
            </ToastProvider>
          </AppProvider>
        </SubscriptionProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
