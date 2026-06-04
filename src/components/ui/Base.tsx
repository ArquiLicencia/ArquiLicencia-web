import React, { ReactNode, ButtonHTMLAttributes } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function Section({ children, className, id }: SectionProps) {
  return (
    <section id={id} className={cn('py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto w-full', className)}>
      {children}
    </section>
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children?: ReactNode;
}

export function Button({ variant = 'primary', size = 'md', className, children, ...props }: ButtonProps) {
  const variants = {
    primary: 'bg-brand text-white hover:bg-brand-dark transition-colors',
    secondary: 'bg-ink text-white hover:bg-black transition-colors',
    outline: 'border-2 border-brand text-brand hover:bg-brand hover:text-white transition-all',
    ghost: 'text-ink hover:bg-gray-100 transition-colors'
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3',
    lg: 'px-8 py-4 text-lg font-semibold'
  };

  return (
    <button 
      className={cn('inline-flex items-center justify-center rounded-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer', variants[variant], sizes[size], className)} 
      {...props} 
    >
      {children}
    </button>
  );
}
