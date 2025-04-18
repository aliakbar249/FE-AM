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
          top: 0,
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
            backgroundColor: '#fff', // ensure white background
            borderBottom: '1px solid #e0e0e0',
          }}
        >
          {!isCollapsed ? (
            <Box
              component="img"
              src={Logo}
              alt="Logo"
              sx={{
                height: '68px',
                maxWidth: '180px',
                width: '100%',
                transition: 'opacity 0.3s ease',
              }}
            />
          ) : (
            <Box
              component="img"
              src={Favicon}
              alt="Favicon"
              sx={{
                height: '36px',
                width: '36px',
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
            top: '20px',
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
                #365E84 100%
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
          transition: 'margin-left 0.1s ease', // Smooth transition
          // transition: 'linear 2s ease',

          // paddingTop: HEADER_HEIGHT,
        }}
      >
        {/* Main Content goes here */}
      </Box>

      {/* Mobile Drawer */}
      <Drawer open={navVisibility} onClose={toggleNav} sx={{ width: `${SIDEBAR_WIDTH}px` }}>
        <Box p={2}>
          <Box component="img" src={Logo} alt="Logo" sx={{ height: '32px', mb: 2 }} />
        </Box>
        <List>{list}</List>
      </Drawer>
    </>
  );
};

export default Sidebar;
