import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "relative overflow-hidden inline-flex items-center justify-center font-bold tracking-wide transition-all duration-300 rounded-xl active:scale-95 disabled:opacity-50 disabled:pointer-events-none group z-10";
  
  const variants = {
    // Glowing Indigo/Violet
    primary: "bg-indigo-600 text-white hover:bg-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.5)] border border-indigo-400/30 hover:shadow-[0_0_30px_rgba(79,70,229,0.8)]",
    // Glowing Emerald/Teal
    secondary: "bg-emerald-600 text-white hover:bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.5)] border border-emerald-400/30",
    // Glassy Outline
    outline: "bg-transparent border border-white/20 text-indigo-300 hover:bg-white/5 hover:border-indigo-400 hover:text-white hover:shadow-[0_0_15px_rgba(99,102,241,0.3)]",
    // Glowing Red
    danger: "bg-rose-600 text-white hover:bg-rose-500 shadow-[0_0_20px_rgba(225,29,72,0.5)] border border-rose-400/30",
    // Subtle
    ghost: "bg-transparent text-slate-400 hover:text-white hover:bg-white/5"
  };

  const sizes = {
    sm: "px-4 py-2 text-xs uppercase tracking-widest",
    md: "px-6 py-3 text-sm uppercase tracking-widest",
    lg: "px-8 py-4 text-base uppercase tracking-widest"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {/* Shine effect overlay */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none"></div>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
};