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
import { meter_add, setup } from 'layouts/navigation';
import MeterProvider from './context';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Status = () => {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`${setup.path + meter_add.parent.path + meter_add.path}`);
  };

  return (
    <MeterProvider>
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
            <Table />
          </Card>
        </Stack>
      </div>
    </MeterProvider>
  );
};

export default Status;
