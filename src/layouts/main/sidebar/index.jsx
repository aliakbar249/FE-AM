import React from 'react';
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

// @project
import { DesktopNavLinksContainer, StyledListItemButton, StyledSidebar } from '../styles';
import { HEADER_HEIGHT, SIDEBAR_WIDTH } from 'config';
import Chip from 'components/mui/chip';

// @icons
import { useLayout } from '../context';
import { navigation } from 'layouts/navigation';
import Collapsible from './collapsible';
import Show from 'components/utils/show';

const Sidebar = () => {
  const { navVisibility, toggleNav } = useLayout();

  const list = navigation.map((item) => {
    if (item.children) {
      return (
        <ListItem key={item.id} sx={{ position: 'relative', mt: 0 }}>
          <Collapsible item={item} />
        </ListItem>
      );
    }
    const Icon = item.icon;
    return (
      <ListItem key={item.id} sx={{ position: 'relative', mt: 0, py: 0 }}>
        <NavLink to={item.path} style={{ textDecoration: 'none', width: '100%' }} end>
          {({ isActive }) => (
            <StyledListItemButton disableRipple isActive={isActive}>
              <ListItemIcon>
                <Icon />
              </ListItemIcon>
              <ListItemText>{item.label}</ListItemText>
              <Show.When isTrue={item.isInActive}>
                <Chip skin="light" size="small" label="Beta" color="info" />
              </Show.When>
            </StyledListItemButton>
          )}
        </NavLink>
      </ListItem>
    );
  });

  return (
    <>
      <StyledSidebar sx={{ display: { xs: 'none', md: 'block' } }}>
        <Box sx={{ position: 'sticky', top: HEADER_HEIGHT }}>
          <DesktopNavLinksContainer>
            <PerfectScrollBar>
              <List>{list}</List>
            </PerfectScrollBar>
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
