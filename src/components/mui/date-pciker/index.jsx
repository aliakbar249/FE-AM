import * as React from 'react';

// @mui
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker as MuiDatePicker } from '@mui/x-date-pickers/DatePicker';

export default function DatePicker(props) {
  return (
    <LocalizationProvider dateAdapter={AdapterMoment}>
      <MuiDatePicker {...props} />
    </LocalizationProvider>
  );
}
