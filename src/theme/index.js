import { createTheme } from '@mui/material/styles';
import DefaultPalette from './palette';
import Typography from './typography';

export function getTheme(mode = 'light', direction) {
  const theme = createTheme({
    palette: DefaultPalette(mode),
    direction,
    shape: {
      borderRadius: '8px',
    },
  });

  return createTheme({
    ...theme,
    typography: Typography(theme),
  });
}
