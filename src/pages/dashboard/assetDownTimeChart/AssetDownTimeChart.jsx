import React, { useState, useEffect } from 'react';
import ChartOne from './ChartOne';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { ToggleButton, ToggleButtonGroup, Box, Card, CircularProgress } from '@mui/material';
import ChartTwo from './ChartTwo';
import { useSelector, useDispatch } from 'react-redux';
import { fetchWorkOrders, selectWorkOrders } from '../../../features/workOrders/workOrdersSlice';

const AssetDownTimeChart = () => {
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.workOrders.isPending);
  const workOrders = useSelector(selectWorkOrders);
  const [viewMode, setViewMode] = useState('month');
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    if (!workOrders || workOrders.length === 0) {
      dispatch(fetchWorkOrders());
    }
  }, [dispatch, workOrders]);

  return (
    <div>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DatePicker
          views={viewMode === 'date' ? ['year', 'month', 'day'] : ['year', 'month']}
          label={viewMode === 'date' ? 'Select Date' : 'Select Month'}
          value={selectedDate ? new Date(selectedDate) : null}
          onChange={(newValue) => {
            if (newValue) {
              const formattedValue = viewMode === 'date' ? newValue.toISOString().split('T')[0] : newValue.toISOString().slice(0, 7);
              setSelectedDate(formattedValue);
            } else {
              setSelectedDate(null);
            }
          }}
          slotProps={{
            textField: {
              variant: 'outlined',
              InputLabelProps: { shrink: true },
              sx: {
                width: 160,
                height: 40,
                mb: 3,
                ml: 1,
                background: 'white',
                borderRadius: 1,
                cursor: 'pointer',
                '& .MuiOutlinedInput-root': {
                  fontSize: '0.65rem',
                  cursor: 'pointer',
                  '& input': { cursor: 'pointer', height: 8, textAlign: 'center' },
                  '& fieldset': { borderColor: '#1968B2' },
                  '&:hover fieldset': { borderColor: '#1968B2' },
                  '&.Mui-focused fieldset': { borderColor: '#1968B2' }
                },
                '& .MuiSvgIcon-root': {
                  color: '#1968B2'
                }
              }
            }
          }}
        />
      </LocalizationProvider>
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
          <CircularProgress sx={{ color: '#1968B2' }} />
        </Box>
      ) : (
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 2 }}>
          <Card sx={cardStyles}>
            <ChartOne workOrders={workOrders} selectedDate={selectedDate} viewMode={viewMode} />
          </Card>
          <Card sx={{ width: '500px' }}>
            <ChartTwo selectedDate={selectedDate} viewMode={viewMode} />
          </Card>
        </Box>
      )}
    </div>
  );
};

const cardStyles = {
  flex: 1,
  minWidth: 500,
  boxShadow: 3,
  borderRadius: '10px'
};

export default AssetDownTimeChart;
