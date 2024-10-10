import React from 'react';

// @mui
import Box from '@mui/material/Box';

// @assets
import LoginBG from 'assets/login.svg';

const Wrapper = ({ children }) => {
  return (
    <Box
      sx={{
        background: `url(${LoginBG})`,
        backgroundPosition: 'center center'
      }}
    >
      <Box display={'flex'} justifyContent={'center'} alignItems={'center'} minHeight={'100vh'}>
        {children}
      </Box>
    </Box>
  );
};

export default Wrapper;
