import Box from '@mui/material/Box';
import { styled } from '@mui/material';

export const StyledHeader = styled(Box)(({ theme }) => ({
  background: theme.palette.background.paper,
  position: 'sticky',
  top: 0,
  padding: theme.spacing(2, 1),
  zIndex: 20
}));
