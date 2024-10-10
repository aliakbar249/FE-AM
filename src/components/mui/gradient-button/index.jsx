import Button from '@mui/material/Button';
import { styled } from '@mui/material';

export const StyledButton = styled(Button)(({ theme, disabled }) => ({
  textTransform: 'unset',
  background: disabled ? theme.palette.action.disabled : theme.palette.customColors.primaryGradient,
  '&:hover': {
    background: !disabled
      ? `linear-gradient(10deg, ${theme.palette.primary.dark} 24.72%, ${theme.palette.primary.main} 93.75%)`
      : 'transparent'
  }
}));
