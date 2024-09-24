import { createTheme } from '@mui/material/styles';
import { LightModePrimary, LightModeSecondary, LightModeText } from './palette';

export function getTheme(mode = 'light', direction) {
  if (mode === 'light') {
    return createTheme({
      direction,
      palette: {
        mode,
        background: {
          default: 'rgba(163, 109, 42, 0.08)',
          paper: '#FFFFFF',
        },
        primary: LightModePrimary,
        secondary: LightModeSecondary,
        text: LightModeText,
      },
    });
  }
  return createTheme({
    palette: {
      mode,
      background: {
        default: 'rgba(163, 109, 42, 0.08)',
        paper: '#FFFFFF',
      },
      primary: LightModePrimary,
      secondary: LightModeSecondary,
      text: LightModeText,
    },
  });
}
