import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Profile from './components/Profile';
import ChatWidget from './components/ChatWidget';
import Login from './components/Login';
import { View } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView(View.DASHBOARD); // Reset to default view on logout
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 font-sans">
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
        onLogout={handleLogout}
      />
      <main className="p-4 sm:p-6 lg:p-8">
        {currentView === View.DASHBOARD && <Dashboard />}
        {currentView === View.PROFILE && <Profile />}
      </main>
      <ChatWidget />
    </div>
  );
};

export default App;