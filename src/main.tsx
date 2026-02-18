import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/normalize.css';
import './styles/variables.css';
import './styles/global.css';
import App from './App/App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
