import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchWorkRequests } from 'features/work-request/workRequestSlice';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';

// @project
import { Heading } from 'components/heading';
import Filters from './filters';
import Table from './table';
import { workRequest_add } from 'layouts/navigation';

// @icon
import { IconPlus } from '@tabler/icons-react';

const WorkRequests = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchWorkRequests());
  }, [dispatch]);

  const openCreateForm = () => {
    navigate(`${workRequest_add.parent.path + workRequest_add.path}`);
  };

  return (
    <div>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
        <Heading>Work Requests</Heading>
        <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
          New Work Request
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

export default WorkRequests;
