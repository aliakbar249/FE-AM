import Button from '@mui/material/Button';
import { styled } from '@mui/material';

export const StyledButton = styled(Button)(({ theme, disabled }) => ({
  textTransform: 'unset',
  background: disabled ? theme.palette.action.disabled : theme.palette.customColors.primaryGradient,
  '&:hover': {
    background: !disabled
      ? `linear-gradient(10deg, ${theme.palette.secondary.main} 24.72%, ${theme.palette.secondary.main} 93.75%)`
      : 'transparent',
    color: `${theme.palette.primary.dark} !important`
  }
}));
