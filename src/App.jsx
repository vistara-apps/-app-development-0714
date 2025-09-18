import React, { useState } from 'react';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { AITools } from './components/AITools';
import { Credits } from './components/Credits';
import { Usage } from './components/Usage';
import { Integrations } from './components/Integrations';
import { AppProvider } from './contexts/AppContext';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'ai-tools':
        return <AITools />;
      case 'credits':
        return <Credits />;
      case 'usage':
        return <Usage />;
      case 'integrations':
        return <Integrations />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        <Header />
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="max-w-7xl mx-auto px-6 py-8">
          {renderContent()}
        </main>
        
        {/* Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute top-3/4 left-1/2 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl" />
        </div>
      </div>
    </AppProvider>
  );
}

export default App;