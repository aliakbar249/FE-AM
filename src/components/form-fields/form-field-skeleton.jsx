import React from 'react';

// @mui
import { Skeleton } from '@mui/material';
const FormFieldSkeleton = () => {
  return <Skeleton variant="rectangular" animation={'wave'} height={50} sx={{ borderRadius: 1 }} />;
};

export default FormFieldSkeleton;
