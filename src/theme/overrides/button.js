const Button = (theme) => {
  return {
    MuiButton: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          lineHeight: 1.71,
          letterSpacing: '0.3px',
          padding: `${theme.spacing(1.2, 2.32)}`
        },
        contained: {
          boxShadow: theme.shadows[3],
          padding: `${theme.spacing(1.2, 2.32)}`
        },
        outlined: {
          padding: `${theme.spacing(1.2, 2.32)}`
        },
        sizeSmall: {
          padding: `${theme.spacing(0.75, 1.45)}`,
          '&.MuiButton-contained': {
            padding: `${theme.spacing(0.75, 1.45)}`
          },
          '&.MuiButton-outlined': {
            padding: `${theme.spacing(0.75, 1.45)}`
          }
        },
        sizeLarge: {
          padding: `${theme.spacing(2.125, 5.5)}`,
          '&.MuiButton-contained': {
            padding: `${theme.spacing(2.125, 6.5)}`
          },
          '&.MuiButton-outlined': {
            padding: `${theme.spacing(1.875, 6.25)}`
          }
        }
      }
    }
  };
};

export default Button;
