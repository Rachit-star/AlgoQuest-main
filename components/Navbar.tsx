
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const location = useLocation();
  
  const navItems = [
    { label: 'Map', path: '/map', icon: 'fa-map' },
    { label: 'Level', path: '/level', icon: 'fa-gamepad' },
    { label: 'Visualizer', path: '/visualizer', icon: 'fa-chart-simple' },
    { label: 'Progress', path: '/progress', icon: 'fa-user' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 p-4 md:top-0 md:bottom-auto">
      <div className="max-w-4xl mx-auto glass rounded-full px-6 py-3 flex items-center justify-between shadow-2xl">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <i className="fas fa-cube text-white text-xs"></i>
          </div>
          <span className="font-outfit font-bold text-xl hidden sm:inline">AlgoQuest</span>
        </Link>
        
        <div className="flex gap-4 md:gap-8">
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path}
              className={`flex flex-col md:flex-row items-center gap-1 md:gap-2 transition-colors ${
                location.pathname === item.path ? 'text-indigo-400 font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <i className={`fas ${item.icon} text-sm`}></i>
              <span className="text-[10px] md:text-sm uppercase tracking-wider">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};
