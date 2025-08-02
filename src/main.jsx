import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Make sure App.jsx exists
import './index.css'; // Optional: your global styles
import { ParallaxProvider } from 'react-scroll-parallax'; // If using parallax

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ParallaxProvider>
      <App />
    </ParallaxProvider>
  </React.StrictMode>
);