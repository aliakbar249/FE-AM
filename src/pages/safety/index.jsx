import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';

// @redux
import { useDispatch } from 'react-redux';
import { fetchSafetyItems } from 'features/safety/safetySlice';

// @project
import { Heading } from 'components/heading';
import Filters from './filters';
import { safety_add } from 'layouts/navigation';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Safety = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const openCreateForm = () => {
    navigate(`${safety_add.parent.path + safety_add.path}`);
  };

  // Fetch safety data on mount
  useEffect(() => {
    console.log('Dispatching fetchSafetyItems...');
    dispatch(fetchSafetyItems());
  }, [dispatch]);

  return (
    <div>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
        <Heading>Safety</Heading>
        <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
          New Safety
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

export default Safety;