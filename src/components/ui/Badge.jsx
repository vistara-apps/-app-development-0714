import React from 'react';
import { cn } from '../../utils/cn';

const variants = {
  primary: 'bg-blue-500/20 text-blue-300 border-blue-400/30',
  secondary: 'bg-white/10 text-white/80 border-white/20',
  success: 'bg-green-500/20 text-green-300 border-green-400/30',
  warning: 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30',
  danger: 'bg-red-500/20 text-red-300 border-red-400/30',
};

export const Badge = ({ children, variant = 'primary', className, ...props }) => {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};