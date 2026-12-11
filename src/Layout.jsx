import { Outlet, useMatch } from 'react-router-dom';
import Sidebar from './Sidebar';
import DemoTour from './components/DemoTour';
import Toast from './components/Toast';
import { FinanceProvider } from './context/FinanceContext';

function Layout() {
  const demoMatch = useMatch('/demo/*');
  const isDemo = Boolean(demoMatch);

  return (
    <FinanceProvider key={isDemo ? 'demo' : 'personal'} sampleData={isDemo}>
      <div className="layout">
        <Sidebar />
        <main className="main-content">
          {demoMatch && <DemoTour page={demoMatch.params['*']} />}
          <Outlet />
        </main>
        <Toast />
      </div>
    </FinanceProvider>
  );
}

export default Layout;
