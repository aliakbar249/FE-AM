import React from 'react';
import { NavLink } from 'react-router-dom';
// @mui
import List from '@mui/material/List';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListItem from '@mui/material/ListItem';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';

// @project
import { DesktopNavLinksContainer, StyledListItemButton, StyledSidebar } from '../styles';
import { SIDEBAR_WIDTH } from 'config';

// @icons
import { useLayout } from '../context';
import { navigation } from 'layouts/navigation';

const Sidebar = () => {
  const { navVisibility, toggleNav } = useLayout();

  const list = navigation.map((item) => {
    const Icon = item.icon;
    return (
      <ListItem key={item.id} sx={{ position: 'relative', mt: 0 }}>
        <NavLink to={item.path} style={{ textDecoration: 'none', width: '100%' }} end>
          {({ isActive }) => (
            <StyledListItemButton disableRipple isActive={isActive}>
              <ListItemIcon>
                <Icon />
              </ListItemIcon>
              <ListItemText>{item.label}</ListItemText>
            </StyledListItemButton>
          )}
        </NavLink>
      </ListItem>
    );
  });

  return (
    <>
      <StyledSidebar sx={{ display: { xs: 'none', md: 'block' } }}>
        <Box sx={{ position: 'sticky', top: 0 }}>
          <Box p={2}>
            <Button sx={{ height: '53.888px' }} onClick={toggleNav}>
              Logo Container
            </Button>
          </Box>
          <DesktopNavLinksContainer>
            <List>{list}</List>
          </DesktopNavLinksContainer>
        </Box>
      </StyledSidebar>
      <Drawer open={navVisibility} onClose={toggleNav} sx={{ width: `${SIDEBAR_WIDTH}px` }}>
        <Box p={2}>
          <Button sx={{ height: '53.888px' }}>Logo Container</Button>
        </Box>
        <List>{list}</List>
      </Drawer>
    </>
  );
};

export default Sidebar;
