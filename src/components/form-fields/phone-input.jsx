import React from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/material.css';

// @mui
import Box from '@mui/material/Box';

const PhoneField = ({ value, onChange, size, props }) => {
  return (
    <Box sx={{ '.react-tel-input .form-control': { width: '100%', borderRadius: 1, py: size && 1.2 } }}>
      <PhoneInput specialLabel="Phone" value={value} onChange={onChange} {...props} />
    </Box>
  );
};

export default PhoneField;
