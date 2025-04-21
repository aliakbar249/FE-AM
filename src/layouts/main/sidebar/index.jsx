import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import PerfectScrollBar from 'react-perfect-scrollbar';

// @mui
import List from '@mui/material/List';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListItem from '@mui/material/ListItem';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Chip from 'components/mui/chip';
import { Divider } from '@mui/material';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';

// @project
import { DesktopNavLinksContainer, StyledListItemButton, StyledSidebar } from '../styles';
import { HEADER_HEIGHT, SIDEBAR_WIDTH } from 'config';
import useParentActive from 'layouts/useParentActive';
import { navigation } from 'layouts/navigation';
import { useLayout } from '../context';
import Show from 'components/utils/show';
import Collapsible from './collapsible';

// Logo assets
import Logo from '/src/assets/logo.svg';
import Favicon from '/favicon/favicon.svg';

const Sidebar = () => {
  const { navVisibility, toggleNav } = useLayout();
  const { checkChildActivation } = useParentActive();
  
  // Set collapsed by default to true
  const [isCollapsed, setIsCollapsed] = useState(true); // Collapsed by default

  const handleCollapseToggle = () => {
    setIsCollapsed((prev) => !prev); // Toggle collapsed state
  };

  const list = navigation.map((item, index) => {
    if (item.children) {
      return (
        <ListItem key={`collapsible-${item.id}`} sx={{ position: 'relative', my: 0, py: 0.5 }}>
          <Collapsible item={item} isCollapsed={isCollapsed} />
        </ListItem>
      );
    }

    const Icon = item.icon;
    return (
      <React.Fragment key={item.id}>
        <ListItem sx={{ position: 'relative', mt: 0, py: 0.5 }}>
          <NavLink to={item.path} style={{ textDecoration: 'none', width: '100%' }} end>
            {({ isActive }) => (
              <StyledListItemButton
                disableRipple
                isActive={isActive || checkChildActivation(item.path)}
                sx={{
                  color: '#fff',
                  justifyContent: isCollapsed ? 'center' : 'flex-start',
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.15)',
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: '#fff',
                    minWidth: isCollapsed ? 'auto' : undefined,
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={'20px'} />
                </ListItemIcon>

                {!isCollapsed && (
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{ style: { color: '#fff' } }}
                  />
                )}

                <Show.When isTrue={item.isInActive}>
                  <Chip skin="light" size="small" label="Beta" color="info" />
                </Show.When>
              </StyledListItemButton>
            )}
          </NavLink>
        </ListItem>
        <Show.When isTrue={index === 2}>
          <Divider />
        </Show.When>
      </React.Fragment>
    );
  });

  return (
    <>
      {/* Sidebar Component */}
      <StyledSidebar
        sx={{
          display: { xs: 'none', md: 'block' },
          width: isCollapsed ? '80px' : `${SIDEBAR_WIDTH}px`, // Adjust width based on collapse state
          transition: 'width 0.3s ease', // Smooth transition
          position: 'fixed',
          top: -9.5,
          left: 0,
          bottom: 0,
          zIndex: 1100,
          backgroundColor: '#fff', // Logo area stays white
          color: '#fff',
        }}
      >
       {/* Logo Section */}
<Box
  sx={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    height: `${HEADER_HEIGHT}px`,
    backgroundColor: '#fff',
    borderBottom: '1px solid #e0e0e0',
  }}
>
  {!isCollapsed ? (
    <Box
      component="img"
      src={Logo}
      alt="Logo"
      sx={{
        height: { xs: '32px', sm: '36px', md: '48px' }, // smaller & responsive
        maxWidth: { xs: '100px', sm: '120px', md: '160px' },
        width: '100%',
        transition: 'opacity 0.3s ease',
        marginTop: '8px',
      }}
      
    />
  ) : (
    <Box
      component="img"
      src={Favicon}
      alt="Favicon"
      sx={{
        height: '40px',
        width: '40px',
        transition: 'opacity 0.3s ease',
      }}
    />
  )}
</Box>


        {/* Collapse Button */}
        <Button
          onClick={handleCollapseToggle}
          sx={{
            position: 'absolute',
            top: '66.5px',
            right: isCollapsed ? '-15px' : '-18px',
            zIndex: 10,
            minWidth: '30px',
            padding: 0,
            height: '30px',
            borderRadius: '50%',
            border: 'none',
            backgroundColor: '#fff',
            boxShadow: '0px 2px 5px rgba(0,0,0,0.2)',
          }}
        >
          {isCollapsed ? <ChevronRight /> : <ChevronLeft />}
        </Button>

        {/* Sidebar Links Start AFTER Logo */}
        <Box
          sx={{
            pt: 2,
            height: `calc(100% - ${HEADER_HEIGHT}px)`,
            background: `
              linear-gradient(
                to bottom,
                #1B4F91 0%,
                #235B9A 35%,
                #2C6AA8 70%,
rgb(132, 142, 219) 100%
              )`,
            color: '#fff',
            backdropFilter: 'blur(4px)',
            borderRight: '1px solid rgba(255, 255, 255, 0.08)',
            boxShadow: '2px 0 10px rgba(27, 79, 145, 0.4)',
            transition: 'all 0.3s ease-in-out',
            '&:hover': {
              boxShadow: '4px 0 15px rgba(27, 79, 145, 0.6)',
            },
          }}
        >
          <DesktopNavLinksContainer>
            <PerfectScrollBar>
              <List sx={{ pb: 10 }}>{list}</List>
            </PerfectScrollBar>
          </DesktopNavLinksContainer>
        </Box>
      </StyledSidebar>

      {/* Main Content */}
      <Box
        sx={{
          marginLeft: isCollapsed ? '80px' : `${SIDEBAR_WIDTH}px`, // Adjust main content position
          // transition: 'linear 0.3s ease', // Smooth transition
          // transition: 'margin-left 300ms ease-in-out',
          transition: 'linear 0.5s ease',
        }}
      >
        {/* Main Content goes here */}
      </Box>

      {/* Mobile Drawer */}
      <Drawer
  open={navVisibility}
  onClose={toggleNav}
  variant="temporary"
  ModalProps={{ keepMounted: true }}
  sx={{
    display: { xs: 'block', sm: 'none' },
    '& .MuiDrawer-paper': {
      width: `${SIDEBAR_WIDTH}px`,
      background: `
        linear-gradient(
          to bottom,
          #1B4F91 0%,
          #235B9A 35%,
          #2C6AA8 70%,
          #365E84 100%
        )`,
      color: '#fff',
      borderRight: '1px solid rgba(255, 255, 255, 0.08)',
      paddingTop: 0, // Remove any padding at the top
    },
  }}
>
  {/* Logo Section - Adjusted to fit the new padding-free space */}
  <Box
    sx={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '56px', // Height to match typical app bar size
      backgroundColor: '#fff',
      borderBottom: '1px solid #e0e0e0',
      padding: 0, // No padding here
    }}
  >
    <Box component="img" src={Logo} alt="Logo" sx={{ height: '28px' }} />
  </Box>

  {/* Sidebar List */}
  <PerfectScrollBar>
    <List sx={{ py: 0 }}>
      {navigation.map((item) => {
        const Icon = item.icon;
        if (item.children) {
          return (
            <ListItem key={item.id} disablePadding sx={{ px: 2 }}>
              <Collapsible item={item} isCollapsed={false} onClick={toggleNav} />
            </ListItem>
          );
        }

        return (
          <NavLink
            key={item.id}
            to={item.path}
            style={{ textDecoration: 'none' }}
            onClick={toggleNav}
          >
            {({ isActive }) => (
              <ListItem
                sx={{
                  px: 2,
                  py: 1.2,
                  backgroundColor: isActive ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
                  borderRadius: 1,
                  my: 0.5,
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 32,
                    mr: 1,
                    color: '#fff',
                  }}
                >
                  <Icon size="20px" />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    sx: { color: '#fff', fontSize: '14px' },
                  }}
                />
              </ListItem>
            )}
          </NavLink>
        );
      })}
    </List>
  </PerfectScrollBar>
</Drawer>



    </>
  );
};

export default Sidebar;
