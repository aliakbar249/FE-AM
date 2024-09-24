import React from 'react';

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
import { IconLayoutDashboard } from '@tabler/icons-react';
import { useLayout } from '../context';

const Sidebar = () => {
  const { navVisibility, toggleNav } = useLayout();

  return (
    <>
      <StyledSidebar sx={{ display: { xs: 'none', md: 'block' } }}>
        <Box p={2}>
          <Button sx={{ height: '53.888px' }} onClick={toggleNav}>
            Logo Container
          </Button>
        </Box>
        <DesktopNavLinksContainer>
          <List>
            {[1, 2, 3, 4, 5, 6].map((item, index) => (
              <ListItem key={item} sx={{ position: 'relative', mt: 0 }}>
                <StyledListItemButton isActive={index === 0} disableRipple>
                  <ListItemIcon>
                    <IconLayoutDashboard />
                  </ListItemIcon>
                  <ListItemText>Dashboard</ListItemText>
                </StyledListItemButton>
              </ListItem>
            ))}
          </List>
        </DesktopNavLinksContainer>
      </StyledSidebar>
      <Drawer open={navVisibility} onClose={toggleNav} sx={{ width: `${SIDEBAR_WIDTH}px` }}>
        <Box p={2}>
          <Button sx={{ height: '53.888px' }}>
            Logo Container
          </Button>
        </Box>
        <List>
          {[1, 2, 3, 4, 5, 6].map((item, index) => (
            <ListItem key={item} sx={{ position: 'relative', mt: 0 }}>
              <StyledListItemButton isActive={index === 0} disableRipple>
                <ListItemIcon>
                  <IconLayoutDashboard />
                </ListItemIcon>
                <ListItemText>Dashboard</ListItemText>
              </StyledListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
};

export default Sidebar;
