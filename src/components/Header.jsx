import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Brain, Zap } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export const Header = () => {
  const { user } = useApp();

  return (
    <header className="glassmorphism border-b border-white/20">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Brain className="h-8 w-8 text-blue-400" />
              <Zap className="h-4 w-4 text-yellow-400 absolute -top-1 -right-1" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">SmartPay AI</h1>
              <p className="text-sm text-white/60">Marketplace</p>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="text-right">
              <p className="text-sm text-white/60">Credits Balance</p>
              <p className="text-lg font-semibold text-white">
                {user.creditsBalance.toLocaleString()}
              </p>
            </div>
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};