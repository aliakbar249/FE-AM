import React from 'react';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';

// @project
import { Heading } from 'components/heading';
import Filters from './filters';

// @icon
import { IconPlus } from '@tabler/icons-react';
import Table from './table';

const Locations = () => {
  return (
    <div>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
        <Heading>Locations</Heading>
        <Button variant="contained" startIcon={<IconPlus />}>
          Location
        </Button>
      </Stack>
      <Stack mt={2}>
        <Card>
          <CardHeader subheader="Filters" />
          <CardContent>
            <Filters />
          </CardContent>
          <Divider />
          <Table />
        </Card>
      </Stack>
    </div>
  );
};

export default Locations;
