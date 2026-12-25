import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import { App } from './App';

const rootEl = document.getElementById('app');
if (rootEl) {
  createRoot(rootEl).render(<App />);
}
