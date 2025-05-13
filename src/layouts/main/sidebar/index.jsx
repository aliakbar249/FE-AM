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

import Logo from '/src/assets/New-logo.png';
import Favicon from '/favicon/facilifi-logo.png';

const Sidebar = () => {
  const { navVisibility, toggleNav } = useLayout();
  const { checkChildActivation } = useParentActive();

  const [isCollapsed, setIsCollapsed] = useState(true);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });

  const handleCollapseToggle = () => {
    setIsCollapsed((prev) => !prev);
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
        <ListItem
          sx={{ position: 'relative', mt: 0, py: 0.5 }}
          onMouseEnter={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setHoveredItem(item.id);
            setTooltipPosition({
              top: rect.top + rect.height / 2,
              left: rect.right,
            });
          }}
          onMouseLeave={() => setHoveredItem(null)}
        >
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
                  position: 'relative',
                }}
              >
                <ListItemIcon
                  sx={{
                    color: '#fff',
                    minWidth: isCollapsed ? 'auto' : undefined,
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={'22px'} />
                </ListItemIcon>

                {!isCollapsed && (
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{ style: { color: '#fff' } }}
                  />
                )}

                {isCollapsed && hoveredItem === item.id && (
                  <Box
                    sx={{
                      position: 'fixed',
                      top: tooltipPosition.top,
                      left: tooltipPosition.left,
                      transform: 'translateY(-270%)',
                      backgroundColor: '#1B4F91',
                      color: '#fff',
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 1,
                      whiteSpace: 'nowrap',
                      boxShadow: '0px 2px 6px rgba(0,0,0,0.2)',
                      zIndex: 2000,
                    }}
                  >
                    {item.label}
                  </Box>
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
      <StyledSidebar
        sx={{
          overflow: 'visible',
          display: { xs: 'none', md: 'block' },
          width: isCollapsed ? '80px' : `${SIDEBAR_WIDTH}px`,
          transition: 'width 0.3s ease',
          position: 'fixed',
          top: -9.5,
          left: 0,
          bottom: 0,
          zIndex: 1100,
          backgroundColor: '#fff',
          color: '#fff',
        }}
      >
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
                height: '65px',
                maxWidth: '200px',
                width: 'auto',
                mt: 1,
                opacity: 1,
                transform: 'translateX(0)',
                transition: 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.4,0,0.2,1)',
              }}
            />
          ) : (
            <Box
              component="img"
              src={Favicon}
              alt="Favicon"
              sx={{
                height: '110px',
                width: '85px',
                display: 'block',
                margin: 'auto',
                opacity: 1,
                mt: -3.5,
                transform: 'translateX(0)',
                transition: 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.4,0,0.2,1)',
                '&.fade-exit': {
                  opacity: 0,
                  transform: 'translateX(-20px)',
                },
                '&.fade-enter': {
                  opacity: 1,
                  transform: 'translateX(0)',
                },
              }}
            />
          )}
          {/* Placeholder for logo area */}
        </Box>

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

        <Box
          sx={{
            pt: 2,
            height: `calc(100% - ${HEADER_HEIGHT}px)`,
            background: `linear-gradient(to bottom, #1B4F91 0%, #235B9A 35%, #2C6AA8 70%, rgb(132, 142, 219) 100%)`,
            color: '#fff',
            backdropFilter: 'blur(4px)',
            borderRight: '1px solid rgba(255, 16, 16, 0.08)',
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

      <Box
        sx={{
          marginLeft: isCollapsed ? '80px' : `${SIDEBAR_WIDTH}px`,
          transition: 'margin-left 30ms ease-in-out', // smoother and visible
        }}
        
      >
        {/* Dashboard grid or main content here */}
        
      </Box>

      <Drawer
        open={navVisibility}
        onClose={toggleNav}
        variant="temporary"
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': {
            width: `${SIDEBAR_WIDTH}px`,
            background: `linear-gradient(to bottom, #1B4F91 0%, #235B9A 35%, #2C6AA8 70%, #365E84 100%)`,
            color: '#fff',
            borderRight: '1px solid rgba(255, 0, 0, 0.08)',
            paddingTop: 0,
          },
        }}
      >
        {/* No logo here either */}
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
