import React from 'react';
import { useNavigate } from 'react-router-dom';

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
import { meter_add } from 'layouts/navigation';
import MeterProvider from './context';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Status = () => {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`/minimal${meter_add.parent.path + meter_add.path}`);
  };

  return (
    <MeterProvider>
      <div>
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
          <Heading>Meter</Heading>
          <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
            Meter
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
    </MeterProvider>
  );
};

export default Status;
