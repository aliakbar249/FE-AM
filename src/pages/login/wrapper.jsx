import React from 'react';

// @mui
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

// @assets
import LogoContainer from 'components/logo-container';

const Wrapper = ({ children }) => {
  return (
    <Box
      sx={{
        background: `url(/login.svg)`,
        // background: `linear-gradient(to bottom,rgb(225, 214, 214) 50%,rgb(10, 106, 171) 50%)`,
        // background: 'linear-gradient(to bottom, rgb(225, 214, 214) 0%, rgb(225, 214, 214) 20%, rgb(10, 106, 171) 20%, rgb(10, 106, 171) 100%)',

        backgroundPosition: 'center center',
        backgroundSize: 'cover',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <Stack px={4} py={2} direction={'row'} justifyContent={'space-between'}>
        <LogoContainer sx={{ width: 200 }} />
        {/* <Stack direction={'row'} alignItems={'center'} spacing={1}>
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
        </Stack> */}
      </Stack>
      <Box
        sx={{
          flexGrow: 1,
          // bgcolor: "orange",
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: "-64px",
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Wrapper;
