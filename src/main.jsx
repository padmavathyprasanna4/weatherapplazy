// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client'; // React 18's createRoot API
import './App.css'; // Include styles
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root')); // React 18 rendering
root.render(<App />);
