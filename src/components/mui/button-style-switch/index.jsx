import React from 'react';

// @mui
import { Button, styled, useTheme } from '@mui/material';
import Switch from '@mui/material/Switch';

// Styled button that mimics MUI outlined button with toggle functionality
const ToggleButton = styled(Button)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  textTransform: 'none',
  fontSize: '0.8125rem',
  fontWeight: 500,
  lineHeight: 1.71,
  letterSpacing: '0.3px'
}));

const ButtonStyleSwitch = ({ value, setValue, label = 'Place label here' }) => {
  const {
    palette: { mode }
  } = useTheme();

  const handleToggle = () => {
    setValue((prev) => !prev);
  };

  return (
    <ToggleButton
      variant="outlined"
      color={mode === 'dark' ? 'secondary' : 'primary'}
      size="small"
      onClick={handleToggle}
      aria-pressed={value}
    >
      <Switch checked={value} onChange={(e) => setValue(e.target.checked)} inputProps={{ 'aria-label': 'controlled' }} size="small" />
      {label}
    </ToggleButton>
  );
};

export default ButtonStyleSwitch;
