import React from 'react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  return (
    <footer className="relative mt-20 bg-gradient-to-r from-slate-900/95 via-indigo-900/95 to-purple-900/95 border-t border-white/10 backdrop-blur-md">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -top-32 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 opacity-50"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <span className="text-white font-bold text-lg">🧠</span>
              </div>
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                AlgoQuest
              </span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Master algorithms through interactive problem-solving. Where complex concepts become intuitive adventures.
            </p>
            <div className="flex gap-4">
              {[
                { icon: '💻', href: '#', label: 'GitHub' },
                { icon: '🐦', href: '#', label: 'Twitter' },
                { icon: '💼', href: '#', label: 'LinkedIn' },
                { icon: '📧', href: '#', label: 'Email' }
              ].map((social, idx) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-slate-800/50 hover:bg-indigo-600/50 rounded-lg flex items-center justify-center transition-all duration-200 border border-slate-700 hover:border-indigo-500/50"
                  aria-label={social.label}
                >
                  <span className="text-lg">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Learning Paths */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              🎯 <span>Learning Paths</span>
            </h3>
            <ul className="space-y-2">
              {[
                'Sorting Algorithms',
                'Search Techniques',
                'Graph Traversal',
                'Dynamic Programming',
                'Data Structures',
                'Tree Algorithms'
              ].map((item, idx) => (
                <li key={idx}>
                  <a 
                    href="#" 
                    className="text-slate-400 hover:text-indigo-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-slate-600 group-hover:bg-indigo-500 rounded-full transition-colors"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Features */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              ⚡ <span>Features</span>
            </h3>
            <ul className="space-y-2">
              {[
                'Interactive Visualizations',
                'Hands-on Coding',
                'Progress Tracking',
                'Concept Challenges',
                'Real-time Feedback',
                'Performance Analytics'
              ].map((item, idx) => (
                <li key={idx}>
                  <a 
                    href="#" 
                    className="text-slate-400 hover:text-purple-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-slate-600 group-hover:bg-purple-500 rounded-full transition-colors"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              🛟 <span>Support</span>
            </h3>
            <ul className="space-y-2">
              {[
                'Documentation',
                'Community Forum',
                'Video Tutorials',
                'FAQs',
                'Bug Reports',
                'Feature Requests'
              ].map((item, idx) => (
                <li key={idx}>
                  <a 
                    href="#" 
                    className="text-slate-400 hover:text-cyan-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-slate-600 group-hover:bg-cyan-500 rounded-full transition-colors"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 border-y border-white/10"
        >
          {[
            { number: '50K+', label: 'Students Learning', icon: '👨‍🎓' },
            { number: '25+', label: 'Algorithms Covered', icon: '🧮' },
            { number: '98%', label: 'Success Rate', icon: '🎯' },
            { number: '500+', label: 'Practice Problems', icon: '💪' }
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                {stat.number}
              </div>
              <div className="text-xs text-slate-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Bottom Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col md:flex-row justify-between items-center pt-8 gap-4"
        >
          <div className="text-slate-400 text-sm">
            <span>© 2026 AlgoQuest. Made with </span>
            <span className="text-red-400 animate-pulse">❤️</span>
            <span> for algorithm enthusiasts</span>
          </div>
          
          <div className="flex items-center gap-6 text-sm">
            {[
              'Privacy Policy',
              'Terms of Service',
              'Cookies',
              'Contact'
            ].map((link, idx) => (
              <a
                key={link}
                href="#"
                className="text-slate-400 hover:text-white transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Easter Egg */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1 }}
          className="absolute bottom-4 right-6 text-xs text-slate-600"
        >
          <span className="hover:text-indigo-400 cursor-pointer transition-colors">
            🐾 Built by algorithm lovers, for algorithm lovers
          </span>
        </motion.div>
      </div>
    </footer>
  );
};