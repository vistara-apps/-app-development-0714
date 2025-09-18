import React from 'react';
import { cn } from '../../utils/cn';

export const Card = ({ children, className, variant = 'default', ...props }) => {
  const variants = {
    default: 'bg-white/10 backdrop-blur-md border border-white/20',
    elevated: 'bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl',
  };

  return (
    <div
      className={cn(
        'rounded-lg p-6',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className, ...props }) => (
  <div className={cn('mb-4', className)} {...props}>
    {children}
  </div>
);

export const CardTitle = ({ children, className, ...props }) => (
  <h3 className={cn('text-xl font-semibold text-white', className)} {...props}>
    {children}
  </h3>
);

export const CardContent = ({ children, className, ...props }) => (
  <div className={cn('text-white/80', className)} {...props}>
    {children}
  </div>
);