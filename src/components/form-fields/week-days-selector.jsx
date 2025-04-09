// import React, { useState } from 'react';
// import { ToggleButton, ToggleButtonGroup, alpha, styled } from '@mui/material';

// const WeekDaysSelector = ({ defaultSelected = [] }) => {
//   const [selectedDays, setSelectedDays] = useState(defaultSelected);

//   const handleChange = (event, newSelectedDays) => {
//     setSelectedDays(newSelectedDays);
//   };

//   const StyledToggleButton = styled(ToggleButton)(({ theme }) => ({
//     borderRadius: '50% !important',
//     width: 50,
//     height: 50,
//     aspectRatio: 1,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: '12px !important',
//     border: 'none !important',
//     margin: '0 4px',
//     fontWeight: '500 !important',
//     transition: 'ease-in 3000ms colors',
//     '&.Mui-selected': {
//       backgroundColor: `${theme.palette.primary.main} !important`,
//       color: theme.palette.mode === 'dark' ? `${theme.palette.text.primary} !important` : `${theme.palette.common.white} !important`
//     },
//     '&:hover': {
//       backgroundColor: theme.palette.mode === 'dark' ? alpha(theme.palette.primary.main, 0.3) : theme.palette.primary.light,
//       color: theme.palette.mode === 'dark' ? theme.palette.primary.dark : theme.palette.primary.main
//     },
//     backgroundColor: 'transparent'
//   }));

//   const daysOfWeek = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

//   return (
//     <ToggleButtonGroup
//       value={selectedDays}
//       onChange={handleChange}
//       aria-label="Weekday selector"
//       exclusive={false}
//       orientation="horizontal"
//     >
//       {daysOfWeek.map((day) => (
//         <StyledToggleButton disableRipple key={day} value={day}>
//           {day}
//         </StyledToggleButton>
//       ))}
//     </ToggleButtonGroup>
//   );
// };

// export default WeekDaysSelector;
import React from 'react';
import { ToggleButton, ToggleButtonGroup, alpha, styled } from '@mui/material';

const WeekDaysSelector = ({ value = [], onChange }) => {
  const handleChange = (event, newSelectedDays) => {
    onChange?.(newSelectedDays); // Notify React Hook Form
  };

  const StyledToggleButton = styled(ToggleButton)(({ theme }) => ({
    borderRadius: '50% !important',
    width: 50,
    height: 50,
    aspectRatio: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px !important',
    border: 'none !important',
    margin: '0 4px',
    fontWeight: '500 !important',
    transition: 'ease-in 3000ms colors',
    '&.Mui-selected': {
      backgroundColor: `${theme.palette.primary.main} !important`,
      color: theme.palette.mode === 'dark' ? `${theme.palette.text.primary} !important` : `${theme.palette.common.white} !important`
    },
    '&:hover': {
      backgroundColor: theme.palette.mode === 'dark' ? alpha(theme.palette.primary.main, 0.3) : theme.palette.primary.light,
      color: theme.palette.mode === 'dark' ? theme.palette.primary.dark : theme.palette.primary.main
    },
    backgroundColor: 'transparent'
  }));

  const daysOfWeek = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

  return (
    <ToggleButtonGroup value={value} onChange={handleChange} aria-label="Weekday selector" exclusive={false} orientation="horizontal">
      {daysOfWeek.map((day) => (
        <StyledToggleButton disableRipple key={day} value={day}>
          {day}
        </StyledToggleButton>
      ))}
    </ToggleButtonGroup>
  );
};

export default WeekDaysSelector;
