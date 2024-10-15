import React, { useState } from 'react';

// @mui
import Menu from '@mui/material/Menu';
import ListItemButton from '@mui/material/ListItemButton';
import List from '@mui/material/List';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material';

// @icon
import { IconSelector, IconSettings, IconLogout } from '@tabler/icons-react';

// @project
import Avatar from 'components/mui/avatar';
import { useUser } from 'hooks/useUser';
import { useAuth } from 'context/auth-provider';
import { greetUser } from 'utils/helper-functions';

const ProfileMenu = () => {
  const [anchorEl, setAnchorEl] = useState(null);

  const theme = useTheme();
  const { user } = useUser();
  const { logout } = useAuth();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Button onClick={handleClick} variant="outlined" sx={{ py: 0.43, px: 1 }}>
        <Avatar sizes={'small'} skin="light" color="secondary" alt={user?.userName} src="/assets/user_img.jpg" />
        <Stack mx={1} textAlign={'left'} sx={{ display: { xs: 'none', sm: 'flex' } }}>
          <Typography variant="subtitle2" fontWeight={600} letterSpacing={1} color="primary">
            {user?.userName}
          </Typography>
          <Typography variant="caption" letterSpacing={0.5}>
            {user?.roleName}
          </Typography>
        </Stack>
        <Stack sx={{ display: { xs: 'none', sm: 'flex' } }}>
          <IconSelector />
        </Stack>
      </Button>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        <Box sx={{ p: 2, pb: 0 }}>
          <Stack direction="row" spacing={0.5} alignItems="center">
            <Typography variant="h6">{greetUser()},</Typography>
            <Typography component="span" variant="h6" sx={{ fontWeight: 400 }}>
              {user?.userName}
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
            <ListItemButton onClick={logout}>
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
