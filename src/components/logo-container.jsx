import React from 'react';

// @mui
import Box from '@mui/material/Box';

// logo
import logo from 'assets/facilifi logo (1).png';  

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
