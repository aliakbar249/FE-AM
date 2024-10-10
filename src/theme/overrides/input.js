const Input = (theme) => {
  const lightColor = '32, 34, 36';
  const darkColor = '231, 227, 252';
  const mainColor = theme.palette.mode === 'light' ? lightColor : darkColor;

  return {
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: `rgba(${mainColor}, 0.5)`, // Adjust this to match the desired color
          '&.Mui-focused': {
            color: `rgba(${mainColor}, 0.5)` // Match the focused label color with border color
          }
        }
      }
    },
    MuiInput: {
      styleOverrides: {
        root: {
          '&:before': {
            borderBottom: `1px solid rgba(${mainColor}, 0.22)`
          },
          '&:hover:not(.Mui-disabled):before': {
            borderBottom: `1px solid rgba(${mainColor}, 0.32)`
          },
          '&.Mui-focused:before': {
            borderBottom: `2px solid rgba(${mainColor}, 0.5)`
          },
          '&.Mui-disabled:before': {
            borderBottomStyle: 'solid'
          }
        }
      }
    },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          backgroundColor: `rgba(${mainColor}, 0.04)`,
          '&:hover:not(.Mui-disabled)': {
            backgroundColor: `rgba(${mainColor}, 0.08)`
          },
          '&:focus': {
            backgroundColor: `rgba(${mainColor}, 0.12)`
          },
          '&:before': {
            borderBottom: `1px solid rgba(${mainColor}, 0.22)`
          },
          '&:hover:not(.Mui-disabled):before': {
            borderBottom: `1px solid rgba(${mainColor}, 0.32)`
          },
          '&.Mui-focused:before': {
            borderBottom: `2px solid rgba(${mainColor}, 0.5)`
          }
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '&:hover:not(.Mui-focused):not(.Mui-disabled) .MuiOutlinedInput-notchedOutline': {
            borderColor: `rgba(${mainColor}, 0.32)`
          },
          '&:hover.Mui-error .MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.error.main
          },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: `rgba(${mainColor}, 0.22)`
          },
          '&.Mui-disabled .MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.text.disabled
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: `rgba(${mainColor}, 0.5)`
          }
        }
      }
    }
  };
};

export default Input;
