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
import { configuration, status_add } from 'layouts/navigation';
import StatusProvider from './context';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Status = () => {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`${configuration.path + status_add.parent.path + status_add.path}`);
  };
  return (
    <StatusProvider>
      <div>
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
          <Heading>Status</Heading>
          <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
            New Status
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
    </StatusProvider>
  );
};

export default Status;
