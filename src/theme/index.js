import { createTheme } from '@mui/material/styles';
import DefaultPalette from './palette';
import Typography from './typography';
import Shadows from './shadows';
import Avatar from './overrides/avatars';
import Button from './overrides/button';
import Card from './overrides/card';
import Input from './overrides/input';

export function getTheme(mode = 'light', direction) {
  const theme = createTheme({
    palette: DefaultPalette(mode),
    direction,
    shape: {
      borderRadius: '8px'
    },
    shadows: Shadows(mode)
  });

  return createTheme({
    ...theme,
    typography: Typography(theme),
    components: {
      ...Avatar(theme),
      ...Button(theme),
      ...Card(theme),
      ...Input(theme)
    }
  });
}
