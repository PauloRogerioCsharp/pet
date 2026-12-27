import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './base.css';
import { App } from './App';

const raiz = document.getElementById('root');
if (!raiz) throw new Error('O elemento #root não está na página.');

createRoot(raiz).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
