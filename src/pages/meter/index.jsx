import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import { CircularProgress, Box } from '@mui/material';

// @project
import { Heading } from 'components/heading';
import Filters from './filters';
import { meter_add } from 'layouts/navigation';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

// Redux (with Redux Toolkit hooks)
import { useDispatch, useSelector } from 'react-redux';
import { fetchMeters } from 'features/meter/meterSlice';

const Status = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Select meters data from Redux store
  const meters = useSelector((state) => state.meter.meters);
  const loading = useSelector((state) => state.meter.loading);
  const error = useSelector((state) => state.meter.error);

  // Fetch meter data on component mount using Redux
  useEffect(() => {
    console.log('Dispatching fetchMeters...');
    dispatch(fetchMeters());
  }, [dispatch]);

  // Debugging logs
  useEffect(() => {
    console.log('Meters:', meters);
    console.log('Loading:', loading);
    console.log('Error:', error);
  }, [meters, loading, error]);

  const openCreateForm = () => {
    navigate(`${meter_add.parent.path + meter_add.path}`);
  };

  return (
    <div>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
        <Heading>Meter</Heading>
        <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
          New Meter
        </Button>
      </Stack>
      <Filters />
      <Stack mt={2}>
        <Card>
          <Divider />
          {loading ? (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight={120}>
              <CircularProgress size={32} color="primary" />
            </Box>
          ) : error ? (
            <p>Error fetching meters: {error}</p>
          ) : (
            <Table data={meters} />
          )}
        </Card>
      </Stack>
    </div>
  );
};

export default Status;