// export const text = {
//   primary: '#202224',
//   secondary: '#797979',
//   disabled: '#b3b3b3',
// };

// export const LightModeActions = {
//   active: 'rgba(0, 0, 0, 0.54)',
//   hover: 'rgba(0, 0, 0, 0.04)',
//   hoverOpacity: 0.04,
//   selected: 'rgba(0, 0, 0, 0.08)',
//   selectedOpacity: 0.08,
//   disabled: 'rgba(0, 0, 0, 0.26)',
//   disabledBackground: 'rgba(0, 0, 0, 0.12)',
//   disabledOpacity: 0.38,
//   focus: 'rgba(0, 0, 0, 0.12)',
//   focusOpacity: 0.12,
//   activatedOpacity: 0.12,
// };

const DefaultPalette = (mode) => {
  // ** Vars
  const lightColor = '32, 34, 36';
  const darkColor = '231, 227, 252';
  const mainColor = mode === 'light' ? lightColor : darkColor;

  const primaryGradient = () => {
    return 'linear-gradient(0deg, #88510E 24.72%, #A36D2A 93.75%)';
  };

  const defaultBgColor = () => {
    return mode === 'light' ? 'rgba(163, 109, 42, 0.08)' : '#222022';
  };
  const paperColor = () => {
    return mode === 'light' ? '#fff' : '#363336';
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
    },
    common: {
      black: '#000',
      white: '#FFF',
    },
    mode: mode,
    primary: {
      lighter: '#fff8e6',
      100: '#ede2d4',
      light: '#dac5aa',
      300: '#c8a77f',
      400: '#b58a55',
      main: '#a36d2a',
      600: '#825722',
      dark: '#624119',
      800: '#412c11',
      darker: '#211608',
      contrastText: '#ffffff',
    },
    secondary: {
      lighter: '#dddddd',
      200: '#bbbbbb',
      light: '#9a9a9a',
      400: '#787878',
      main: '#565656',
      600: '#454545',
      700: '#343434',
      dark: '#222222',
      darker: '#111111',
      contrastText: '#ffffff',
    },
    success: {
      light: '#6AD01F',
      main: '#56CA00',
      dark: '#4CB200',
      contrastText: '#FFF',
    },
    error: {
      light: '#FF6166',
      main: '#FF4C51',
      dark: '#E04347',
      contrastText: '#FFF',
    },
    warning: {
      light: '#FFCA64',
      main: '#FFB400',
      dark: '#E09E00',
      contrastText: '#FFF',
    },
    info: {
      light: '#32BAFF',
      main: '#16B1FF',
      dark: '#139CE0',
      contrastText: '#FFF',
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
      A700: '#303030',
    },
    text: {
      primary: `rgba(${mainColor}, 1)`,
      secondary: `rgba(${mainColor}, 0.68)`,
      disabled: `rgba(${mainColor}, 0.38)`,
    },
    divider: `rgba(${mainColor}, 0.12)`,
    background: {
      paper: paperColor(),
      default: defaultBgColor(),
    },
    action: {
      active: `rgba(${mainColor}, 0.54)`,
      hover: `rgba(${mainColor}, 0.04)`,
      selected: `rgba(${mainColor}, 0.08)`,
      disabled: `rgba(${mainColor}, 0.3)`,
      disabledBackground: `rgba(${mainColor}, 0.18)`,
      focus: `rgba(${mainColor}, 0.12)`,
    },
  };
};

export default DefaultPalette;
