import React from 'react';

const Footer = () => {
  return (
  <footer className="bg-gray-200 dark:bg-gray-800 py-10 text-gray-800 dark:text-white text-center z-10">  
      <p>© {new Date().getFullYear()} Paza. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
