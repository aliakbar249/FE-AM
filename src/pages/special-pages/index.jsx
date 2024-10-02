import React from 'react';
import { Paper } from '@mui/material';
import ComingSoonImg from 'assets/coming-soon.jpg';

const ComingSoon = () => {
  return (
    <Paper
      sx={{
        minHeight: '10',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        '& img': { maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', height: 'auto' }
      }}
    >
      <img src={ComingSoonImg} alt="Coming Soon" />
    </Paper>
  );
};

export default ComingSoon;
