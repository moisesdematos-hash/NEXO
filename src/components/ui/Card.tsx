import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'flat' | 'outline' | 'interactive';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, variant = 'default', padding = 'md', className = '', ...props }, ref) => {
    const base =
      'rounded-2xl transition-[border-color,box-shadow,background-color,transform] duration-200 overflow-hidden';

    const variants = {
      default:
        'surface-card text-zinc-900 dark:text-zinc-100',
      flat:
        'bg-zinc-100/90 dark:bg-zinc-900/70 border border-transparent text-zinc-900 dark:text-zinc-100',
      outline:
        'bg-transparent border border-zinc-200 dark:border-white/[0.1] text-zinc-900 dark:text-zinc-100',
      interactive:
        'surface-card hover:border-indigo-400/70 dark:hover:border-indigo-400/50 hover:shadow-[var(--specular-top),var(--shadow-elevated)] cursor-pointer text-zinc-900 dark:text-zinc-100 active:scale-[0.985]',
    };

    const paddings = {
      none: 'p-0',
      sm: 'p-3 sm:p-4',
      md: 'p-5 sm:p-6',
      lg: 'p-6 sm:p-8',
    };

    return (
      <div ref={ref} className={`${base} ${variants[variant]} ${paddings[padding]} ${className}`} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
