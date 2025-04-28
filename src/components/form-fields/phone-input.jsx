import React from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/material.css';

// @mui
import Box from '@mui/material/Box';

const PhoneField = ({ value, onChange, size, props }) => {
  return (
    <Box
    sx={{
      '.react-tel-input .form-control, .special-lable': {
        width: '100%',
        borderRadius: 1,
        py: size && 1.2,
        backgroundColor: '#EDF3F9',
        boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', 
        transition: 'box-shadow 0.3s ease',
      },
      '.react-tel-input .special-label': {
  backgroundColor: 'transparent',
  top: '-10px', 
  fontSize: '13px', 
  left: '12px', 
  color: '#81858C', 
},

    }}
    
    
    >
      <PhoneInput
        specialLabel="Phone*"
        value={value}
        onChange={onChange}
        {...props}
      />
    </Box>
  );
};

export default PhoneField;
