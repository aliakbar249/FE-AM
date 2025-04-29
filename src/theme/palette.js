import { alpha } from '@mui/material';

const DefaultPalette = (mode) => {
  // ** Vars
  const lightColor = '32, 34, 36';
  const darkColor = '231, 227, 252';
  const mainColor = mode === 'light' ? lightColor : darkColor;

  const primaryGradient = () => {
    return 'linear-gradient(0deg, #14538e 24.72%, #1968b2 93.75%)';
  };

  const defaultBgColor = () => {
    return mode === 'light' ? alpha('#1968b2', 0.08) : '#0f131f';
  };
  const paperColor = () => {
    return mode === 'light' ? '#fff' : '#161c2a';
  };
  return {
    customColors: {
      dark: `rgba(${darkColor},1)`,
      main: `rgba(${mainColor},1)`,
      light: `rgba(${lightColor},1)`,
      darkBg: '#28243D',
      lightBg: '#F4F5FA',
      primaryGradient: primaryGradient(),
      bodyBg: mode === 'light' ? '#F4F5FA' : '#28243D',
      tableHeaderBg: mode === 'light' ? '#F9FAFC' : '#3D3759',
      tableRowOdd: mode === 'light' ? '#FFF' : '#161C2A',
      tableRowEven: mode === 'light' ? '#EDF3F9' : '#222835'
    },
    common: {
      black: '#000',
      white: '#FFF'
    },
    mode: mode,
    primary: {
      lighter: '#d1e1f0',
      light: '#a3c3e0',
      300: '#75a4d1',
      400: '#4786c1',
      main: '#1968b2',
      600: '#14538e',
      dark: '#0f3e6b',
      800: '#0a2a47',
      darker: '#051524',
      contrastText: '#ffffff'
    },
    secondary: {
      lighter: '#fdfdfd',
      light: '#fbfbfc',
      300: '#f9f9fa',
      400: '#f7f7f9',
      main: '#f5f5f7',
      600: '#c4c4c6',
      dark: '#939394',
      800: '#626263',
      darker: '#313131',
      contrastText: '#1968b2'
    },
    success: {
      light: '#6AD01F',
      main: '#56CA00',
      dark: '#4CB200',
      contrastText: '#FFF'
    },
    error: {
      light: '#FF6166',
      main: '#FF4C51',
      dark: '#E04347',
      contrastText: '#FFF'
    },
    warning: {
      light: '#FFCA64',
      main: '#FFB400',
      dark: '#E09E00',
      contrastText: '#FFF'
    },
    info: {
      light: '#32BAFF',
      main: '#16B1FF',
      dark: '#139CE0',
      contrastText: '#FFF'
    },
    grey: {
      50: '#FAFAFA',
      100: '#F5F5F5',
      200: '#EEEEEE',
      300: '#E0E0E0',
      400: '#BDBDBD',
      500: '#9E9E9E',
      600: '#757575',
      700: '#616161',
      800: '#424242',
      900: '#212121',
      A100: '#D5D5D5',
      A200: '#AAAAAA',
      A400: '#616161',
      A700: '#303030'
    },
    text: {
      // primary: `rgba(${mainColor}, 1)`,
      primary: `rgba(${mainColor}, 0.8)`,
      secondary: `rgba(${mainColor}, 0.5)`,
      listing: `rgba(${mainColor}, 0.6)`,
      disabled: `rgba(${mainColor}, 0.38)`
    },
    divider: `rgba(${mainColor}, 0.12)`,
    background: {
      paper: paperColor(),
      default: defaultBgColor()
    },
    action: {
      active: `rgba(${mainColor}, 0.54)`,
      hover: `rgba(${mainColor}, 0.04)`,
      selected: `rgba(${mainColor}, 0.08)`,
      disabled: `rgba(${mainColor}, 0.3)`,
      disabledBackground: `rgba(${mainColor}, 0.18)`,
      focus: mode === 'dark' ? `rgba(${mainColor}, 0.12)` : `rgba(${darkColor},0.7)`
    }
  };
};

export default DefaultPalette;
