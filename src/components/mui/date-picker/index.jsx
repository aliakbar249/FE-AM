import * as React from 'react';

// @mui
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker as MuiDatePicker } from '@mui/x-date-pickers/DatePicker';

// Wrap the component in forwardRef
const DatePicker = React.forwardRef((props, ref) => {
  return (
    <LocalizationProvider dateAdapter={AdapterMoment}>
      <MuiDatePicker
        {...props}
        slotProps={{
          textField: {
            ...props.slotProps?.textField,
            inputRef: ref // Assign the ref to inputRef here
          }
        }}
      />
    </LocalizationProvider>
  );
});
DatePicker.displayName = 'DatePicker';
export default DatePicker;
