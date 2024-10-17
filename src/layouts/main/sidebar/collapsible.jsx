import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

// @mui
import List from '@mui/material/List';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListItem from '@mui/material/ListItem';
import Collapse from '@mui/material/Collapse';
import Divider from '@mui/material/Divider';
import { styled } from '@mui/material';

// @project
import { StyledListItemButton } from '../styles';

// @icons
import { IconChevronDown, IconChevronUp } from '@tabler/icons-react';
import Show from 'components/utils/show';
import Chip from 'components/mui/chip';

const DottedDivider = styled(Divider)({
  borderWidth: '2px',
  borderStyle: 'dashed'
});

const Collapsible = ({ item }) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const toggleCollapse = () => setOpen((prev) => !prev);

  useEffect(() => {
    const isActive = item.children.some((child) => location.pathname.includes(child.path));
    setOpen(isActive);
  }, [item.children, location.pathname]);

  const list = item.children.map((child) => {
    const Icon = child.icon;
    return (
      <ListItem key={child.id} sx={{ position: 'relative', mt: 0, py: 0 }}>
        <NavLink to={item.path + child.path} style={{ textDecoration: 'none', width: '100%' }} end>
          {({ isActive }) => (
            <StyledListItemButton
              disableRipple
              isActive={isActive}
              sx={{
                '&::before': {
                  transform: 'translateX(-180%)'
                }
              }}
            >
              <ListItemIcon>
                <Icon />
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
          <Icon />
        </ListItemIcon>
        <ListItemText primary={item.label} />
        {open ? <IconChevronUp /> : <IconChevronDown />}
      </StyledListItemButton>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List>{list}</List>
      </Collapse>
      <DottedDivider sx={{ mt: 2 }} />
    </div>
  );
};

export default Collapsible;
