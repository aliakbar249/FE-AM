import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Menu from '@mui/material/Menu';
import ListItemButton from '@mui/material/ListItemButton';
import List from '@mui/material/List';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material';

// @icon
import { IconSelector, IconSettings, IconLogout } from '@tabler/icons-react';

const ProfileMenu = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  const theme = useTheme();
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Button onClick={handleClick} variant="outlined">
        <Avatar title="N" sizes={'small'} color="primary" />
        <Stack mx={1} textAlign={'left'} sx={{ display: { xs: 'none', sm: 'flex' } }}>
          <Typography variant="subtitle2" fontWeight={600} letterSpacing={1} color="primary">
            Moni Roy
          </Typography>
          <Typography variant="caption" letterSpacing={0.5}>
            Admin
          </Typography>
        </Stack>
        <Stack sx={{ display: { xs: 'none', sm: 'flex' } }}>
          <IconSelector />
        </Stack>
      </Button>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        <Box sx={{ p: 2, pb: 0 }}>
          <Stack direction="row" spacing={0.5} alignItems="center">
            <Typography variant="h6">{'Good Evening'},</Typography>
            <Typography component="span" variant="h6" sx={{ fontWeight: 400 }}>
              {'Ali'}
            </Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 2, pt: 0 }}>
          <List
            component="nav"
            sx={{
              width: '100%',
              maxWidth: 350,
              minWidth: 300,
              borderRadius: '10px',
              [theme.breakpoints.down('md')]: {
                minWidth: '100%'
              },
              '& .MuiListItemButton-root': {
                mt: 0.5
              }
            }}
          >
            <ListItemButton disabled>
              <ListItemIcon>
                <IconSettings stroke={1.5} size="1.3rem" />
              </ListItemIcon>
              <ListItemText>Profile Settings</ListItemText>
            </ListItemButton>
            <ListItemButton onClick={() => navigate('/auth/login')}>
              <ListItemIcon>
                <IconLogout stroke={1.5} size="1.3rem" />
              </ListItemIcon>
              <ListItemText>Logout</ListItemText>
            </ListItemButton>
          </List>
        </Box>
      </Menu>
    </>
  );
};

export default ProfileMenu;
