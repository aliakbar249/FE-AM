import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ChartOne from './ChartOne';
import ChartTwo from './ChartTwo';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { ToggleButton, ToggleButtonGroup, Box, Card } from '@mui/material';

// API
import { getWorkOrders } from 'services/work-order';
import { getPreventiveMaintenances } from 'services/pm';

const WorkOrderChart = () => {
  const location = useLocation();

  const [workOrders, setWorkOrders] = useState([]);
  const [pmOrders, setPmOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [workOrdersData, pmOrdersData] = await Promise.all([getWorkOrders(), getPreventiveMaintenances()]);
        setWorkOrders(workOrdersData);
        setPmOrders(pmOrdersData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // const workOrders = useMemo(() => location.state?.workOrders || [], [location.state?.workOrders]);
  // const pmOrders = useMemo(() => location.state?.pmOrders || [], [location.state?.pmOrders]);

  const [viewMode, setViewMode] = useState('month');
  const [selectedDate, setSelectedDate] = useState(null);

  return (
    <div>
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

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 2 }}>
        <Card sx={cardStyles}>
          <ChartOne workOrders={workOrders} selectedDate={selectedDate} viewMode={viewMode} />
        </Card>
        <Card sx={cardStyles}>
          <ChartTwo workOrders={workOrders} pmOrders={pmOrders} selectedDate={selectedDate} viewMode={viewMode} />
        </Card>
      </Box>
    </div>
  );
};

const cardStyles = {
  flex: 1,
  minWidth: 500,
  boxShadow: 3,
  borderRadius: '10px'
};

export default WorkOrderChart;
