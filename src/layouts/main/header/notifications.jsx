import React from 'react';

// @mui
import IconButton from '@mui/material/IconButton';

// @icons
import { IconBell } from '@tabler/icons-react';

const Notifications = () => {
  return (
    <IconButton color='secondary'>
      <IconBell />
    </IconButton>
  );
};

export default Notifications;
