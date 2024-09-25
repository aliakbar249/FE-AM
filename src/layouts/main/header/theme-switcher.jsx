import React from 'react';

// @mui
import { Menu, MenuItem, IconButton, ListItemIcon, ListItemText } from '@mui/material';
import Tooltip from '@mui/material/Tooltip';

// @project
import { useThemeConfig } from 'context/theme-provider';

// @icons
import { IconSun, IconMoon, IconDeviceDesktop } from '@tabler/icons-react';

const ThemeSwitcher = () => {
  const { state, setMode, setSystemMode } = useThemeConfig();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const icon = () => {};
  return (
    <>
      <Tooltip title='Theme'>
        <IconButton onClick={handleClick}>
          {state.settedTheme === 'light' ? <IconSun /> : state.settedTheme === 'dark' ? <IconMoon /> : <IconDeviceDesktop />}
        </IconButton>
      </Tooltip>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        <MenuItem
          onClick={() => {
            setMode('light');
            handleClose();
          }}
        >
          <ListItemIcon>
            <IconSun />
          </ListItemIcon>
          <ListItemText>Light</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => {
            setMode('dark');
            handleClose();
          }}
        >
          <ListItemIcon>
            <IconMoon />
          </ListItemIcon>
          <ListItemText>Dark</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => {
            setSystemMode();
            handleClose();
          }}
        >
          <ListItemIcon>
            <IconDeviceDesktop />
          </ListItemIcon>
          <ListItemText>System</ListItemText>
        </MenuItem>
      </Menu>
    </>
  );
};

export default ThemeSwitcher;
