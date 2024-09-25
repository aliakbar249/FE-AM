import { RouterProvider } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// @mui
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';

// @project-files
import { router } from './router/index';
import { getTheme } from 'theme';
import { useThemeConfig } from 'context/theme-provider';

function App() {
  const { state } = useThemeConfig();
  const { t, i18n } = useTranslation();
  const languages = [
    { code: 'en', Label: 'English' },
    { code: 'de', Label: 'German' },
  ];

  return (
    <ThemeProvider theme={getTheme(state.mode, state.direction)}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
