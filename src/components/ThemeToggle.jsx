import React, { useEffect, useState } from 'react';

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div
      onClick={() => setDarkMode(!darkMode)}
      className={`w-16 h-8 flex items-center bg-gray-300 dark:bg-gray-600 rounded-full px-1 cursor-pointer transition duration-500`}
    >
      <div
        className={`w-6 h-6 rounded-full shadow-md transform duration-300 ease-in-out
          ${darkMode ? 'translate-x-8 bg-yellow-400' : 'translate-x-0 bg-gray-800'}`}
      ></div>
    </div>
  );
};

export default ThemeToggle;
