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
import { measurement_add } from 'layouts/navigation';
import UnitProvider from './context';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Status = () => {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`/minimal${measurement_add.parent.path + measurement_add.path}`);
  };

  return (
    <UnitProvider>
      <div>
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
          <Heading>Unit</Heading>
          <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
            Unit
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
    </UnitProvider>
  );
};

export default Status;
