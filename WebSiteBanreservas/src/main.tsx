import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.js';
import { AppManagerProvider } from 'providers/AppManagerProvider.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppManagerProvider>
      <App />
    </AppManagerProvider>
  </StrictMode>,
)
