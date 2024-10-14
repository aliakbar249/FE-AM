import React from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
// import CardContent from '@mui/material/CardContent';
// import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';

// @project
import { Heading } from 'components/heading';
// import Filters from './filters';
import LocationProvider from './context';
import { location_add } from 'layouts/navigation';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Locations = () => {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`/minimal${location_add.parent.path + location_add.path}`);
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
        <Stack mt={2}>
          <Card>
            {/* <CardHeader subheader="Filters" />
            <CardContent>
              <Filters />
            </CardContent> */}
            <Divider />
            <Table />
          </Card>
        </Stack>
      </div>
    </LocationProvider>
  );
};

export default Locations;
