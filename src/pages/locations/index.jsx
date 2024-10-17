import React from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';

// @project
import { Heading } from 'components/heading';
import Filters from './filters';
import LocationProvider from './context';
import { location_add, setup } from 'layouts/navigation';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Locations = () => {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`${setup.path + location_add.parent.path + location_add.path}`);
  };

  return (
    <LocationProvider>
      <div>
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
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
    </LocationProvider>
  );
};

export default Locations;
