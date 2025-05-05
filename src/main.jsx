import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import React from 'react';

// @redux
import { Provider } from 'react-redux';
import store from '../src/app/store'; // Make sure this path is correct

// @project-files
import App from './App.jsx';
import './i18n';
import './index.css';
import 'react-perfect-scrollbar/dist/css/styles.css';

import { ThemeConfigProvider } from 'context/theme-provider.jsx';

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <Provider store={store}>
      <ThemeConfigProvider>
        <App />
      </ThemeConfigProvider>
    </Provider>
    // </StrictMode>
);
