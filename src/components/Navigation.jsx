import React from 'react';
import { 
  Home, 
  Cpu, 
  CreditCard, 
  Settings, 
  BarChart3,
  Zap 
} from 'lucide-react';
import { cn } from '../utils/cn';

export const Navigation = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'ai-tools', label: 'AI Tools', icon: Cpu },
    { id: 'credits', label: 'Credits', icon: CreditCard },
    { id: 'usage', label: 'Usage', icon: BarChart3 },
    { id: 'integrations', label: 'Integrations', icon: Settings },
  ];

  return (
    <nav className="glassmorphism border-b border-white/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex space-x-8 overflow-x-auto">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={cn(
                'flex items-center space-x-2 py-4 px-2 border-b-2 transition-all',
                'whitespace-nowrap text-sm font-medium',
                activeTab === id
                  ? 'border-blue-400 text-white'
                  : 'border-transparent text-white/60 hover:text-white hover:border-white/30'
              )}
            >
              <Icon size={18} />
              <span>{label}</span>
              {id === 'ai-tools' && (
                <Zap size={14} className="text-yellow-400" />
              )}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};