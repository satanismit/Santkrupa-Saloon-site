import React, { useState } from 'react';
import { SalonProvider, useSalon } from './context/SalonContext';
import { HomePage } from './pages/Home/HomePage';
import { AdminLoginPage } from './pages/AdminLogin/AdminLoginPage';
import { AdminDashboardPage } from './pages/AdminDashboard/AdminDashboardPage';

type AppView = 'customer' | 'admin';

const AppRouter: React.FC = () => {
  const [view, setView] = useState<AppView>('customer');
  const { isAdminAuthenticated, loginDemoAdmin, logoutDemoAdmin } = useSalon();

  if (view === 'admin') {
    if (!isAdminAuthenticated) {
      return (
        <AdminLoginPage
          onSuccess={() => loginDemoAdmin()}
          onBackToSite={() => setView('customer')}
        />
      );
    }

    return (
      <AdminDashboardPage
        onBackToSite={() => setView('customer')}
        onLogout={() => {
          logoutDemoAdmin();
          setView('customer');
        }}
      />
    );
  }

  return <HomePage onOpenAdmin={() => setView('admin')} />;
};

export function App() {
  return (
    <SalonProvider>
      <AppRouter />
    </SalonProvider>
  );
}

export default App;
