import React from 'react';
import { Chip, styled } from '@mui/material';

const CustomChip = styled(Chip)(({ theme }) => ({
  backgroundColor: theme.palette.primary.lighter, // lighter color
  color: theme.palette.primary.main, // main color
  '&:hover': {
    backgroundColor: theme.palette.primary.light, // optional hover color
  },
}));

export default CustomChip;
