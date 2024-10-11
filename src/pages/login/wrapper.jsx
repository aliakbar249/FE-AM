import React from 'react';

// @mui
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

// @assets
import LoginBG from 'assets/login.svg';
import LogoContainer from 'components/logo-container';

const Wrapper = ({ children }) => {
  return (
    <Box
      sx={{
        background: `url(${LoginBG})`,
        backgroundPosition: 'center center',
        backgroundSize: 'cover',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <Stack px={4} py={1} direction={'row'} justifyContent={'space-between'}>
        <LogoContainer sx={{ width: 200 }} />
        <Stack direction={'row'} alignItems={'center'} spacing={1}>
          <Typography sx={{ color: { xs: 'primary.dark', md: 'secondary.main' } }} variant="subtitle1" fontWeight={600}>
            Don’t have an account?
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            sx={{
              textTransform: 'none',
              fontWeight: 600,
              '&:hover': {
                bgcolor: 'primary.dark',
                color: 'secondary.main'
              }
            }}
          >
            Sign Up
          </Button>
        </Stack>
      </Stack>
      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Wrapper;
