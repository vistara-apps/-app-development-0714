import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: 'user123',
    email: 'user@example.com',
    creditsBalance: 1000,
  });

  const [usageLogs, setUsageLogs] = useState([]);
  const [integrations, setIntegrations] = useState([
    { id: 1, platform: 'HubSpot', connected: false, apiKey: '' },
    { id: 2, platform: 'Shopify', connected: false, apiKey: '' },
    { id: 3, platform: 'Stripe', connected: true, apiKey: 'sk_test_...' },
  ]);

  const aiModules = [
    {
      moduleId: 'market-sizing',
      name: 'Market Sizing & Trends',
      description: 'Generate TAM/SAM/SOM estimates and market growth analysis',
      costPerUse: 50,
      icon: '📊',
      category: 'Analytics'
    },
    {
      moduleId: 'competitive-intel',
      name: 'Competitive Intelligence',
      description: 'Track competitors and pricing benchmarks',
      costPerUse: 30,
      icon: '🔍',
      category: 'Intelligence'
    },
    {
      moduleId: 'demand-forecast',
      name: 'Demand Forecasting',
      description: 'Predict future demand patterns',
      costPerUse: 40,
      icon: '📈',
      category: 'Forecasting'
    },
    {
      moduleId: 'pricing-optimization',
      name: 'Pricing Optimization',
      description: 'Optimize pricing strategies with AI',
      costPerUse: 35,
      icon: '💰',
      category: 'Optimization'
    },
    {
      moduleId: 'automated-outreach',
      name: 'Automated Outreach',
      description: 'Generate personalized outreach campaigns',
      costPerUse: 25,
      icon: '📧',
      category: 'Marketing'
    },
    {
      moduleId: 'content-summarization',
      name: 'Content Summarization',
      description: 'Summarize documents and market reports',
      costPerUse: 15,
      icon: '📝',
      category: 'Content'
    }
  ];

  const useCredits = (amount) => {
    if (user.creditsBalance >= amount) {
      setUser(prev => ({
        ...prev,
        creditsBalance: prev.creditsBalance - amount
      }));
      return true;
    }
    return false;
  };

  const addCredits = (amount) => {
    setUser(prev => ({
      ...prev,
      creditsBalance: prev.creditsBalance + amount
    }));
  };

  const logUsage = (moduleId, creditsUsed, output) => {
    const newLog = {
      logId: Date.now().toString(),
      userId: user.userId,
      moduleId,
      timestamp: new Date().toISOString(),
      creditsUsed,
      output
    };
    setUsageLogs(prev => [newLog, ...prev]);
  };

  const updateIntegration = (id, updates) => {
    setIntegrations(prev => 
      prev.map(integration => 
        integration.id === id ? { ...integration, ...updates } : integration
      )
    );
  };

  const value = {
    user,
    setUser,
    usageLogs,
    integrations,
    aiModules,
    useCredits,
    addCredits,
    logUsage,
    updateIntegration,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};