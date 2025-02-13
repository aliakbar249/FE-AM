import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

// @mui
import List from '@mui/material/List';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListItem from '@mui/material/ListItem';
import Collapse from '@mui/material/Collapse';
import Box from '@mui/material/Box';

// @project
import { StyledListItemButton } from '../styles';
import Show from 'components/utils/show';
import Chip from 'components/mui/chip';
import useParentActive from 'layouts/useParentActive';

// @icons
import { IconChevronDown } from '@tabler/icons-react';

const Collapsible = ({ item }) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { checkChildActivation } = useParentActive();

  const toggleCollapse = () => setOpen((prev) => !prev);

  useEffect(() => {
    const isActive = item.children.some((child) => location.pathname.includes(child.path));
    setOpen(isActive);
  }, [item.children, location.pathname]);

  // const list = item.children.map((child) => {
  //   const Icon = child.icon;
  //   return (
  //     <>
  //       <ListItem key={`${item.id}-${child.id}`} sx={{ position: 'relative', mt: 0, p: 0, py: 0.5 }}>
  //         <NavLink to={item.path + child.path} style={{ textDecoration: 'none', width: '100%' }} end>
  //           {({ isActive }) => (
  //             <StyledListItemButton disableRipple isActive={isActive || checkChildActivation(item.path + child.path)}>
  //               <ListItemIcon>
  //                 <Icon size={'20px'} />
  //               </ListItemIcon>
  //               <ListItemText>{child.label}</ListItemText>
  //               <Show.When isTrue={child.isInActive}>
  //                 <Chip skin="light" size="small" label="Beta" color="info" />
  //               </Show.When>
  //             </StyledListItemButton>
  //           )}
  //         </NavLink>
  //       </ListItem>
  //     </>
  //   );
  // });

  const list = item.children.map((child) => {
    const Icon = child.icon;
    return (
      <ListItem key={`${item.id}-${child.id}`} sx={{ position: 'relative', mt: 0, p: 0, py: 0.5 }}>
        <NavLink to={item.path + child.path} style={{ textDecoration: 'none', width: '100%' }} end>
          {({ isActive }) => (
            <StyledListItemButton disableRipple isActive={isActive || checkChildActivation(item.path + child.path)}>
              <ListItemIcon>
                <Icon size={'20px'} />
              </ListItemIcon>
              <ListItemText>{child.label}</ListItemText>
              <Show.When isTrue={child.isInActive}>
                <Chip skin="light" size="small" label="Beta" color="info" />
              </Show.When>
            </StyledListItemButton>
          )}
        </NavLink>
      </ListItem>
    );
  });

  const Icon = item.icon;
  return (
    <div style={{ width: '100%' }}>
      <StyledListItemButton onClick={toggleCollapse} disableRipple>
        <ListItemIcon>
          <Icon size={'20px'} />
        </ListItemIcon>
        <ListItemText primary={item.label} />
        <Box
          sx={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 300ms ease',
            transformOrigin: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <IconChevronDown />
        </Box>
      </StyledListItemButton>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List>{list}</List>
      </Collapse>
    </div>
  );
};

export default Collapsible;
