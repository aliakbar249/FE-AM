import React from 'react';

// @mui
import Typography from '@mui/material/Typography';

const Heading = ({ children, ...props }) => {
  return (
    <Typography component={'h1'} variant='h5' fontWeight={700} {...props}>
      {children}
    </Typography>
  );
};

const SubHeading = ({ children, ...props }) => {
  return (
    <Typography component={'h2'} fontWeight={600} {...props}>
      {children}
    </Typography>
  );
};

export { Heading, SubHeading };
