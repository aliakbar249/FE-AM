import React from 'react';

// @mui
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

import Show from './utils/show';

const LoadButton = ({ children, isLoading, ...props }) => {
  return (
    <Button {...props}>
      <Show.When isTrue={isLoading}>
        <CircularProgress size={25} color="grey" sx={{ mr: 1 }} />
      </Show.When>
      {children}
    </Button>
  );
};

export default LoadButton;
