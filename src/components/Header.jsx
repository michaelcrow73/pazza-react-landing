import React from 'react';
import ThemeToggle from './ThemeToggle';
import logo from '../assets/logo.png'; // Add this at the top
import { motion } from 'framer-motion';
const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
       <a href="/" className="flex items-center space-x-2">
  <img src={logo} alt="Logo" className="h-10 w-auto object-contain" />
</a>
        {/* Navigation & Toggle */}
        <div className="flex items-center space-x-6">
          <nav>
            <ul className="flex space-x-6 text-gray-700 dark:text-gray-200 font-medium text-lg">
              <li>
                <a href="#about" className="hover:text-blue-500 transition-colors">About</a>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-500 transition-colors">Services</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-blue-500 transition-colors">Contact</a>
              </li>
            </ul>
          </nav>
          {/* Theme toggle button */}
          <ThemeToggle />
        </div>
        <motion.img
  src={logo}
  alt="Logo"
  className="h-10 w-auto object-contain"
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
/>
      </div>
    </header>
  );
};

export default Header;