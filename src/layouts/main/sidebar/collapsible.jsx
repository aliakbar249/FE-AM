import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import List from '@mui/material/List';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListItem from '@mui/material/ListItem';
import Collapse from '@mui/material/Collapse';
import Box from '@mui/material/Box';

import { StyledListItemButton } from '../styles';
import Show from 'components/utils/show';
import Chip from 'components/mui/chip';
import useParentActive from 'layouts/useParentActive';

import { IconChevronDown } from '@tabler/icons-react';

const Collapsible = ({ item, isCollapsed }) => {
  const [open, setOpen] = useState(false);
  const [hoveredChild, setHoveredChild] = useState(null);
  const [hoveredMain, setHoveredMain] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });

  const location = useLocation();
  const { checkChildActivation } = useParentActive();

  const toggleCollapse = () => setOpen((prev) => !prev);

  useEffect(() => {
    const isActive = item.children.some((child) => location.pathname.includes(child.path));
    setOpen(isActive);
  }, [item.children, location.pathname]);

  const list = item.children.map((child) => {
    const Icon = child.icon;
    const fullPath = item.path + child.path;

    return (
      <ListItem
        key={`${item.id}-${child.id}`}
        sx={{ position: 'relative', mt: 0, p: 0, py: 0.5 }}
        onMouseEnter={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setTooltipPosition({
            top: rect.top + rect.height / 2,
            left: rect.right,
          });
          setHoveredChild(child.id);
        }}
        onMouseLeave={() => setHoveredChild(null)}
      >
        <NavLink to={fullPath} style={{ textDecoration: 'none', width: '100%' }} end>
          {({ isActive }) => (
            <StyledListItemButton
              disableRipple
              isActive={isActive || checkChildActivation(fullPath)}
              sx={{ color: '#fff', position: 'relative' }}
            >
              <ListItemIcon sx={{ color: '#fff' }}>
                <Icon size={'20px'} />
              </ListItemIcon>

              {!isCollapsed && (
                <ListItemText
                  primary={child.label}
                  primaryTypographyProps={{ style: { color: '#fff' } }}
                />
              )}

              <Show.When isTrue={child.isInActive}>
                <Chip skin="light" size="small" label="Beta" color="info" />
              </Show.When>

              {isCollapsed && hoveredChild === child.id && (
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
                  {child.label}
                </Box>
              )}
            </StyledListItemButton>
          )}
        </NavLink>
      </ListItem>
    );
  });

  const Icon = item.icon;

  return (
    <div style={{ width: '100%' }}>
      <StyledListItemButton
        onClick={toggleCollapse}
        disableRipple
        onMouseEnter={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setTooltipPosition({
            top: rect.top + rect.height / 2,
            left: rect.right,
          });
          setHoveredMain(true);
        }}
        onMouseLeave={() => setHoveredMain(false)}
        sx={{
          color: '#fff',
          justifyContent: isCollapsed ? 'center' : 'flex-start',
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
          <Icon size={'20px'} />
        </ListItemIcon>

        {!isCollapsed && (
          <ListItemText
            primary={item.label}
            primaryTypographyProps={{ style: { color: '#fff' } }}
          />
        )}

        {!isCollapsed && (
          <Box
            sx={{
              transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 300ms ease',
              transformOrigin: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
            }}
          >
            <IconChevronDown />
          </Box>
        )}

        {isCollapsed && hoveredMain && (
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
      </StyledListItemButton>

      <Collapse in={open} timeout="auto" unmountOnExit>
        <List>{list}</List>
      </Collapse>
    </div>
  );
};

export default Collapsible;
