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
import { safety_add, setup } from 'layouts/navigation';
import SafetyProvider from './context';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Types = () => {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`${setup.path + safety_add.parent.path + safety_add.path}`);
  };

  return (
    <SafetyProvider>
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
    </SafetyProvider>
  );
};

export default Types;
