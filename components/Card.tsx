import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  glowColor?: 'indigo' | 'rose' | 'emerald' | 'amber' | 'cyan';
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  hoverable = false, 
  onClick,
  glowColor = 'indigo'
}) => {
  // Map colors to RGB values for the shadow opacity trick
  const colorMap: Record<string, string> = {
    indigo: '99, 102, 241',
    rose: '244, 63, 94',
    emerald: '16, 185, 129',
    amber: '245, 158, 11',
    cyan: '6, 182, 212'
  };

  const rgb = colorMap[glowColor] || colorMap.indigo;

  return (
    <div 
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B0F1E]/80 backdrop-blur-xl
        transition-all duration-500 ease-out group
        ${hoverable ? `cursor-pointer hover:translate-y-[-4px] hover:border-white/20` : ''}
        ${className}
      `}
      style={{ 
        boxShadow: hoverable ? `0 0 40px -10px rgba(${rgb}, 0.3)` : 'none'
      }}
    >
      {/* Cinematic Top Highlight (The "Glass" lip) */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50"></div>
      
      {/* Content Container */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Background Gradient Mesh (Subtle depth) */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, rgba(${rgb}, 1), transparent 70%)`
        }}
      ></div>
    </div>
  );
};