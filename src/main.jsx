import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// @project-files
import React from 'react';
import App from './App.jsx';
import './i18n';
import './index.css';
import 'react-perfect-scrollbar/dist/css/styles.css';

import { ThemeConfigProvider } from 'context/theme-provider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeConfigProvider>
      <App />
    </ThemeConfigProvider>
  </StrictMode>
);
