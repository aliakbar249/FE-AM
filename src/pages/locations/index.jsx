import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';

// @redux
import { useDispatch } from 'react-redux';
import { fetchLocations } from 'features/locations/locationsSlice'; // Fetch location-specific data

// @project
import { Heading } from 'components/heading';
import Filters from './filters';
import { location_add } from 'layouts/navigation';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Locations = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const openCreateForm = () => {
    navigate(`${location_add.parent.path + location_add.path}`);
  };

  // Fetch location data on mount
  useEffect(() => {
    console.log('Dispatching fetchLocations...');
    dispatch(fetchLocations());
  }, [dispatch]);

  return (
    <div>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Heading>Locations</Heading>
        <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
          New Location
        </Button>
      </Stack>
      <Filters />
      <Stack mt={2}>
        <Card>
          <Divider />
          <Table />
        </Card>
      </Stack>
    </div>
  );
};

export default Locations;