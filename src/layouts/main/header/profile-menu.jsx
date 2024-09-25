import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Typography from '@mui/material/Typography';

// @icon
import { IconSelector, IconSettings, IconLogout } from '@tabler/icons-react';

const ProfileMenu = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Button onClick={handleClick}>
        <Avatar title='N' sizes={'small'} />
        <Stack mx={1} textAlign={'left'} sx={{ display: { xs: 'none', sm: 'flex' } }}>
          <Typography variant='subtitle2' fontWeight={600}>
            Moni Roy
          </Typography>
          <Typography variant='caption'>Admin</Typography>
        </Stack>
        <Stack sx={{ display: { xs: 'none', sm: 'flex' } }}>
          <IconSelector />
        </Stack>
      </Button>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        <MenuItem disableRipple disabled sx={{ display: { xs: 'block', sm: 'none' } }}>
          <Stack mx={1} textAlign={'left'}>
            <Typography variant='subtitle2' fontWeight={600}>
              Moni Roy
            </Typography>
            <Typography variant='caption'>Admin</Typography>
          </Stack>
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <ListItemIcon>
            <IconSettings />
          </ListItemIcon>
          <ListItemText>Profile Settings</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleClose();
            navigate('/auth/login');
          }}
        >
          <ListItemIcon>
            <IconLogout />
          </ListItemIcon>
          <ListItemText>Logout</ListItemText>
        </MenuItem>
      </Menu>
    </>
  );
};

export default ProfileMenu;
