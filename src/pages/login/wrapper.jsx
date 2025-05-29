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
      <Stack
        sx={{
          '@media (max-width: 1030px)': {
            display: 'none'
          }
        }}
        px={4}
        py={2}
        direction={'row'}
        justifyContent={'space-between'}
      >
        <LogoContainer
          sx={{
            width: {
              md: 160, // ≥900px
              xl: 200 // ≥1536px
            }
          }}
        />
      </Stack>
      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: '-64px',
          '@media (max-width: 1030px)': {
            marginTop: '64px'
          }
        }}
      >
        {children}
      </Box>

      <Box
        sx={{
          position: 'fixed',
          bottom: 16,
          left: 0,
          width: '100%',
          textAlign: 'center',
          color: 'grey.600',
          fontSize: 14,
          zIndex: 100
        }}
      >
        © {new Date().getFullYear()} Powered by FACILIFI
      </Box>
    </Box>
  );
};

export default Wrapper;
