import { createTheme } from '@mui/material/styles';
import DefaultPalette from './palette';
import Typography from './typography';

export function getTheme(mode = 'light', direction) {
  const theme = createTheme({
    palette: DefaultPalette(mode),
    direction,
  });

  return createTheme({
    ...theme,
    typography: Typography(theme),
  });
}
