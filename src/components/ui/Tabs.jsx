import React, { useState } from 'react';
import { cn } from '../../utils/cn';

export const Tabs = ({ children, defaultValue, className }) => {
  const [activeTab, setActiveTab] = useState(defaultValue);

  return (
    <div className={cn('w-full', className)}>
      {React.Children.map(children, child =>
        React.cloneElement(child, { activeTab, setActiveTab })
      )}
    </div>
  );
};

export const TabsList = ({ children, activeTab, setActiveTab, className }) => (
  <div className={cn(
    'flex space-x-1 rounded-lg bg-white/10 p-1 backdrop-blur-sm',
    className
  )}>
    {React.Children.map(children, child =>
      React.cloneElement(child, { activeTab, setActiveTab })
    )}
  </div>
);

export const TabsTrigger = ({ value, children, activeTab, setActiveTab, className }) => (
  <button
    onClick={() => setActiveTab(value)}
    className={cn(
      'px-3 py-2 text-sm font-medium rounded-md transition-all',
      'focus:outline-none focus:ring-2 focus:ring-blue-500',
      activeTab === value
        ? 'bg-white text-gray-900 shadow-sm'
        : 'text-white/70 hover:text-white hover:bg-white/10',
      className
    )}
  >
    {children}
  </button>
);

export const TabsContent = ({ value, children, activeTab, className }) => {
  if (activeTab !== value) return null;
  
  return (
    <div className={cn('mt-4', className)}>
      {children}
    </div>
  );
};