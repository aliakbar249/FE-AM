import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';

// @redux
import { useDispatch } from 'react-redux';
import { fetchMeasurements } from 'features/measurement/measurementSlice';

// @project
import { Heading } from 'components/heading';
import Filters from './filters';
import { measurement_add, configuration } from 'layouts/navigation';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Measurement = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const openCreateForm = () => {
    navigate(`${configuration.path + measurement_add.parent.path + measurement_add.path}`);
  };

  // Fetch measurement data on mount
  useEffect(() => {
    dispatch(fetchMeasurements());
  }, [dispatch]);

  return (
    <div>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
        <Heading>Unit</Heading>
        <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
          New Unit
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

export default Measurement;