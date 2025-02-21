import React, { useState, useMemo } from 'react';
import { LineChart } from '@mui/x-charts/LineChart';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Box, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { useLocation } from 'react-router-dom';

const WorkOrdersChart = () => {
  const [viewMode, setViewMode] = useState('month');
  const [selectedDate, setSelectedDate] = useState(null);
  const location = useLocation();
  const workOrders = useMemo(() => location.state?.workOrders || [], [location.state?.workOrders]);

  const MONTHS_ORDER = useMemo(() => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], []);

  const getMonthLabel = (date) => new Date(date).toLocaleString('default', { month: 'short' });

  const aggregatedData = useMemo(() => {
    const workOrderCounts = {};

    workOrders.forEach((order) => {
      const date = new Date(order.createdAt);
      const formattedDate = date.toISOString().split('T')[0];
      const month = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;
      const monthLabel = getMonthLabel(date);

      if (selectedDate) {
        if (viewMode === 'date' && formattedDate !== selectedDate) return;
        if (viewMode === 'month' && !formattedDate.startsWith(selectedDate)) return;

        if (!workOrderCounts[formattedDate]) {
          workOrderCounts[formattedDate] = { Created: 0, Completed: 0, Pending: 0 };
        }
        workOrderCounts[formattedDate].Created += 1;
        order.status === 'completed' ? workOrderCounts[formattedDate].Completed++ : workOrderCounts[formattedDate].Pending++;
      } else {
        if (!workOrderCounts[monthLabel]) {
          workOrderCounts[monthLabel] = { Created: 0, Completed: 0, Pending: 0 };
        }
        workOrderCounts[monthLabel].Created += 1;
        order.status === 'completed' ? workOrderCounts[monthLabel].Completed++ : workOrderCounts[monthLabel].Pending++;
      }
    });

    if (selectedDate && !workOrderCounts[selectedDate]) {
      workOrderCounts[selectedDate] = { Created: 0, Completed: 0, Pending: 0 };
    }

    const dataKeys = Object.keys(workOrderCounts);
    if (dataKeys.length === 1) {
      const onlyKey = dataKeys[0];
      const onlyDate = new Date(onlyKey);

      const prevDate = new Date(onlyDate);
      prevDate.setDate(prevDate.getDate() - 1);
      const prevDateStr = prevDate.toISOString().split('T')[0];

      const nextDate = new Date(onlyDate);
      nextDate.setDate(nextDate.getDate() + 1);
      const nextDateStr = nextDate.toISOString().split('T')[0];

      if (!workOrderCounts[prevDateStr]) {
        workOrderCounts[prevDateStr] = { Created: 0, Completed: 0, Pending: 0 };
      }
      if (!workOrderCounts[nextDateStr]) {
        workOrderCounts[nextDateStr] = { Created: 0, Completed: 0, Pending: 0 };
      }
    }

    return Object.keys(workOrderCounts).map((key) => ({
      label: key,
      Created: workOrderCounts[key]?.Created || 0,
      Completed: workOrderCounts[key]?.Completed || 0,
      Pending: workOrderCounts[key]?.Pending || 0
    }));
  }, [selectedDate, viewMode, workOrders]);

  return (
    <>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <ToggleButtonGroup value={viewMode} exclusive onChange={(e, newValue) => newValue && setViewMode(newValue)} sx={{ mb: 2 }}>
          <ToggleButton
            value="date"
            sx={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: 40,
              '&.Mui-selected': {
                backgroundColor: '#1968B2',
                color: 'white',
                '&:hover': { backgroundColor: '#1968B2' }
              },
              backgroundColor: 'white',
              color: '#1968B2',
              border: '1px solid #1968B2'
            }}
          >
            Date View
          </ToggleButton>

          <ToggleButton
            value="month"
            sx={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 150,
              height: 40,
              '&.Mui-selected': {
                backgroundColor: '#1968B2',
                color: 'white',
                '&:hover': { backgroundColor: '#1968B2' }
              },
              backgroundColor: 'white',
              color: '#1968B2',
              border: '1px solid #1968B2'
            }}
          >
            Month View
          </ToggleButton>
        </ToggleButtonGroup>

        <DatePicker
          views={viewMode === 'date' ? ['year', 'month', 'day'] : ['year', 'month']}
          label={selectedDate ? '' : viewMode === 'date' ? 'Select Date' : 'Select Month'}
          value={selectedDate ? new Date(selectedDate) : null}
          onChange={(newValue) => {
            if (newValue) {
              const formattedValue = viewMode === 'date' ? newValue.toLocaleDateString('en-CA') : newValue.toISOString().slice(0, 7);
              setSelectedDate(formattedValue);
            } else {
              setSelectedDate(null);
            }
          }}
          slotProps={{
            textField: {
              variant: 'outlined',
              InputLabelProps: { shrink: false },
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
                '& .MuiInputBase-input': {
                  textAlign: 'center'
                },
                '& .MuiInputLabel-root': {
                  display: selectedDate ? 'none' : 'block',
                  color: '#1968B2',
                  top: '18%',
                  left: '40%',
                  transform: 'translateX(-50%)',
                  textAlign: 'center',
                  fontWeight: '500 !important'
                },
                '& .MuiSvgIcon-root': {
                  color: '#1968B2'
                }
              }
            }
          }}
        />
      </LocalizationProvider>
      {workOrders.length === 0 ? (
        <Typography>No work orders available</Typography>
      ) : (
        <Box
          sx={{
            background: 'white',
            borderRadius: '10px',
            padding: '20px',
            boxShadow: '0px 4px 10px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}
        >
          <LineChart
            width={500}
            height={300}
            series={[
              { data: aggregatedData.map((d) => d.Created), label: 'Created', color: 'blue' },
              { data: aggregatedData.map((d) => d.Completed), label: 'Completed', color: 'green' },
              { data: aggregatedData.map((d) => d.Pending), label: 'Pending', color: 'orange' }
            ]}
            xAxis={[{ scaleType: 'point', data: aggregatedData.map((d) => d.label) }]}
          />
        </Box>
      )}
    </>
  );
};

export default WorkOrdersChart;
