import React from 'react';
import { cn } from '../../utils/cn';

export const Input = ({ className, label, icon, ...props }) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-white">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        <input
          className={cn(
            'w-full px-3 py-2 rounded-lg border border-white/30',
            'bg-white/10 backdrop-blur-sm text-white placeholder-white/60',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
            icon && 'pl-10',
            className
          )}
          {...props}
        />
      </div>
    </div>
  );
};