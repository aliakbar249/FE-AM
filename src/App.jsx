import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
// import { useTranslation } from 'react-i18next';

// @mui
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';

// @project-files
import { router } from './router/index';
import { getTheme } from 'theme';
import { useThemeConfig } from 'context/theme-provider';

const queryClient = new QueryClient();

function App() {
  const { state } = useThemeConfig();
  // const { t, i18n } = useTranslation();
  // const languages = [
  //   { code: 'en', Label: 'English' },
  //   { code: 'de', Label: 'German' }
  // ];
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster richColors position="top-right" />
      <ThemeProvider theme={getTheme(state.mode, state.direction)}>
        <CssBaseline />
        <RouterProvider router={router} />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
