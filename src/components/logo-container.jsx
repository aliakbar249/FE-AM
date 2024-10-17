import React from 'react';

// @mui
import Box from '@mui/material/Box';

// logo
import logo from 'assets/logo.svg';

const LogoContainer = ({ sx, ...props }) => {
  return (
    <Box
      sx={{
        '& img': {
          maxWidth: '100%',
          objectFit: 'contain'
        },
        ...sx
      }}
      {...props}
    >
      <img src={logo} alt="logo" />
    </Box>
  );
};

export default LogoContainer;
