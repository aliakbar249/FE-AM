import React from 'react';

// @mui
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

// @assets
import LogoContainer from 'components/logo-container';

const Wrapper = ({ children }) => {
  return (
    <Box
      sx={{
        background: `url(/login.svg)`,
        backgroundPosition: 'center center',
        backgroundSize: 'cover',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <Stack px={4} py={2} direction={'row'} justifyContent={'space-between'}>
        <LogoContainer sx={{ width: 200 }} />
      </Stack>
      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: '-64px'
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Wrapper;
