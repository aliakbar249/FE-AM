import React from 'react';

// @mui
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

// @assets
import LoginBG from 'assets/login.svg';

const Wrapper = ({ children }) => {
  return (
    <Box
      sx={{
        background: `url(${LoginBG})`,
        backgroundPosition: 'center center',
      }}
    >
      <Box display={'flex'} justifyContent={'center'} alignItems={'center'} minHeight={'100vh'}>
        <Card sx={{ borderRadius: '20px', p: 8,px:4, width: '100%', maxWidth: '520px', boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px' }}>
          <CardContent>{children}</CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default Wrapper;
