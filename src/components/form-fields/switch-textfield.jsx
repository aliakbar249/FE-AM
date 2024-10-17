import React from 'react';
import { Switch, FormControl, FormControlLabel } from '@mui/material';
import { styled, alpha } from '@mui/system';
import { Controller } from 'react-hook-form';

export const StyledFormControl = styled(FormControl)(({ theme, size }) => ({
  '& .MuiFormControlLabel-root': {
    width: '100%',
    margin: 0,
    color: theme.palette.mode === 'dark' ? alpha(theme.palette.common.white, 0.23) : alpha(theme.palette.common.black, 0.23),
    border: '1px solid',
    borderRadius: '8px',
    padding: size === 'small' ? theme.spacing(0, 1.2) : theme.spacing(1, 1.2),
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    '&:hover': {
      borderColor: theme.palette.mode === 'dark' ? theme.palette.customColors.main : theme.palette.common.black
    },
    '&:hover:not(.Mui-focused):not(.Mui-disabled) .MuiOutlinedInput-notchedOutline': {
      borderColor: `rgba(${theme.palette.customColors.main}, 0.32)`
    },
    '&:hover.Mui-error .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.palette.error.main
    },
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: `rgba(${theme.palette.customColors.main}, 0.22)`
    },
    '&.Mui-disabled .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.palette.text.disabled
    },
    '& .MuiFormControlLabel-label': {
      color: theme.palette.text.secondary
    }
  }
}));

const SwitchTextField = ({ name, label, control, defaultValue = false }) => {
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      render={({ field: { value, onChange } }) => (
        <FormControlLabel control={<Switch checked={value} onChange={onChange} color="primary" />} label={label} labelPlacement="start" />
      )}
    />
  );
};

export default SwitchTextField;
