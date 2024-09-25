import Box from '@mui/material/Box';
import { styled } from '@mui/material';
import ListItemButton from '@mui/material/ListItemButton';
import ListItem from '@mui/material/ListItem';

// @project
import { SIDEBAR_WIDTH } from 'config';

export const StyledMainLayout = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',

  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: `${SIDEBAR_WIDTH}px 1fr`,
  },

  direction: 'ltr',

  // Adjust for RTL layout
  ...(theme.direction === 'rtl' && {
    gridTemplateColumns: '1fr',
    direction: 'rtl',
    [theme.breakpoints.up('md')]: {
      gridTemplateColumns: `1fr ${SIDEBAR_WIDTH}px`,
    },
  }),
}));

export const StyledSidebar = styled(Box)(({ theme }) => ({
  background: theme.palette.background.paper,
  // padding: '0 16px 0',
  direction: 'ltr',
  // Adjust for RTL layout
  ...(theme.direction === 'rtl' && {
    order: 2,
    direction: 'rtl',
  }),
}));

export const DashboardContainer = styled('main')(({ theme }) => ({
  direction: 'ltr',
  // Adjust for RTL layout
  ...(theme.direction === 'rtl' && {
    order: 1,
    direction: 'rtl',
  }),
}));

export const MainDasboardArea = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
}));

export const StyledHeader = styled(Box)(({ theme }) => ({
  background: theme.palette.background.paper,
  padding: '16px 0',
}));

export const DesktopNavLinksContainer = styled(Box)(({ theme }) => ({
  overflowY: 'auto',
  position: 'sticky',
  top: 4,
  height: 'calc(100vh - 85.888px)',
}));

export const StyledListItemButton = styled(ListItemButton, {
  shouldForwardProp: (prop) => prop !== 'isActive',
})(({ theme, isActive }) => ({
  borderRadius: '8px',
  position: 'relative',
  textTransform: 'capitalize',
  gap: '5px',
  background: isActive ? 'linear-gradient(0deg, #88510E 24.72%, #A36D2A 93.75%)' : 'transparent',
  color: isActive ? theme.palette.common.white : theme.palette.text.primary,
  '& *': {
    fontSize: '14px',
    fontWeight: 600,
    color: 'inherit !important',
  },
  '& .MuiListItemIcon-root': {
    minWidth: 'auto',
    color: isActive ? theme.palette.common.white : 'inherit',
  },
  '&:hover': {
    backgroundColor: isActive ? theme.palette.primary.dark : theme.palette.action.hover,
  },
  '&::before': {
    display: isActive ? 'block' : 'none',
    content: "''",
    position: 'absolute',
    top: 0,
    left: 0,
    transform: 'translateX(-136%)',
    height: '100%',
    width: '30px',
    borderRadius: '8px',
    backgroundColor: theme.palette.primary.main,
  },
}));
