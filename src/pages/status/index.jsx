import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';

// @redux
import { useDispatch } from 'react-redux';
import { fetchStatuses } from 'features/status/statusSlice';

// @project
import { Heading } from 'components/heading';
import Filters from './filters';
import { configuration, status_add } from 'layouts/navigation';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Status = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const openCreateForm = () => {
    navigate(`${configuration.path + status_add.parent.path + status_add.path}`);
  };

  // Fetch status data on mount
  useEffect(() => {
    dispatch(fetchStatuses());
  }, [dispatch]);

  return (
    <div>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
        <Heading>Status</Heading>
        <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
          New Status
        </Button>
      </Stack>
      <Filters />
      <Stack mt={0.5}>
        <Card>
          <Divider />
          <Table />
        </Card>
      </Stack>
    </div>
  );
};

export default Status;