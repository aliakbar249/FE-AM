import React from 'react';

// @mui
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import Tooltip from '@mui/material/Tooltip';

// @icons
import { IconBellFilled } from '@tabler/icons-react';

const Notifications = () => {
  return (
    <Tooltip title='Notification'>
      <IconButton color='info'>
        <Badge badgeContent={4} color='error'>
          <IconBellFilled />
        </Badge>
      </IconButton>
    </Tooltip>
  );
};

export default Notifications;
