import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FinanceProvider } from './context/FinanceContext';
import PageErrorBoundary from './components/PageErrorBoundary';
import Layout from './Layout';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Transactions = lazy(() => import('./pages/Transactions'));
const Summary = lazy(() => import('./pages/Summary'));
const Budgets = lazy(() => import('./pages/Budgets'));
const Simulator = lazy(() => import('./pages/Simulator'));
const LandingPage = lazy(() => import('./pages/LandingPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageLoader() {
  return <p className="page-status" role="status">Loading page…</p>;
}

function App() {
  return (
    <FinanceProvider>
      <BrowserRouter>
        <PageErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route element={<Layout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/transactions" element={<Transactions />} />
                <Route path="/summary" element={<Summary />} />
                <Route path="/budgets" element={<Budgets />} />
                <Route path="/simulator" element={<Simulator />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </PageErrorBoundary>
      </BrowserRouter>
    </FinanceProvider>
  );
}

export default App;
