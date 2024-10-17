import Box from '@mui/material/Box';
import { styled, alpha } from '@mui/material';
import ListItemButton from '@mui/material/ListItemButton';

// @project
import { HEADER_HEIGHT, SIDEBAR_WIDTH } from 'config';

export const StyledMainLayout = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  width: '100%',
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: `${SIDEBAR_WIDTH}px 1fr`
  },

  direction: 'ltr',

  // Adjust for RTL layout
  ...(theme.direction === 'rtl' && {
    gridTemplateColumns: '1fr',
    direction: 'rtl',
    [theme.breakpoints.up('md')]: {
      gridTemplateColumns: `1fr ${SIDEBAR_WIDTH}px`
    }
  })
}));

export const StyledSidebar = styled(Box)(({ theme }) => ({
  background: theme.palette.background.paper,
  direction: 'ltr',
  // Adjust for RTL layout
  ...(theme.direction === 'rtl' && {
    order: 2,
    direction: 'rtl'
  })
}));

export const DashboardContainer = styled('main')(({ theme }) => ({
  direction: 'ltr',
  width: '100%', // Take full width
  maxWidth: '100vw', // Ensure no horizontal overflow
  overflowX: 'hidden', // Prevent horizontal scrolling
  // Adjust for RTL layout
  ...(theme.direction === 'rtl' && {
    order: 1,
    direction: 'rtl'
  })
}));

export const MainDasboardArea = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2)
}));

export const StyledHeader = styled('header')(({ theme }) => ({
  background: theme.palette.background.paper,
  padding: theme.spacing(1.34, 0),
  position: 'sticky',
  top: 0,
  zIndex: 1000
}));

export const DesktopNavLinksContainer = styled(Box)(() => ({
  overflowY: 'auto',
  height: `calc(100vh - ${HEADER_HEIGHT}px - 1px)`
}));

export const StyledListItemButton = styled(ListItemButton, {
  shouldForwardProp: (prop) => prop !== 'isActive'
})(({ theme, isActive }) => ({
  borderRadius: theme.shape.borderRadius,
  textTransform: 'capitalize',
  padding: theme.spacing(0.8, 2),
  gap: '5px',
  background: isActive ? alpha(theme.palette.primary.main, 0.2) : 'transparent',
  color: isActive ? theme.palette.primary.main : theme.palette.text.primary,
  '& .MuiListItemText-primary': { fontSize: '14px', transform: 'translateY(1.1px)' },
  '& *': {
    color: 'inherit !important'
  },
  '& .MuiListItemIcon-root': {
    minWidth: 'auto',
    color: isActive ? theme.palette.common.white : 'inherit'
  },
  '&:hover': {
    backgroundColor: isActive ? alpha(theme.palette.primary.main, 0.3) : theme.palette.action.hover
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
    backgroundColor: alpha(theme.palette.primary.main, 0.4)
  }
}));
