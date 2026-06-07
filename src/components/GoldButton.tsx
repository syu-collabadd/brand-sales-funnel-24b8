import React from 'react'

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'outline'
  children: React.ReactNode
}

export function GoldButton({ size = 'md', variant = 'primary', className = '', children, ...props }: Props) {
  const sizeClasses = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-7 py-3.5 text-base',
    lg: 'px-10 py-4 text-lg',
  }

  if (variant === 'outline') {
    return (
      <button
        className={`${sizeClasses[size]} font-semibold rounded-full border-2 border-gold text-gold hover:bg-gold hover:text-near-black transition-all duration-200 tracking-wide ${className}`}
        {...props}
      >
        {children}
      </button>
    )
  }

  return (
    <button
      className={`${sizeClasses[size]} font-semibold rounded-full bg-gradient-to-r from-gold to-gold-light text-near-black hover:from-gold-light hover:to-gold glow-gold-sm hover:glow-gold transition-all duration-200 tracking-wide disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
