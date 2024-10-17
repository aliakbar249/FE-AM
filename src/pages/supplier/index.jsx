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
import { setup, supplier_add } from 'layouts/navigation';
import TypeProvider from './context';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Supplier = () => {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`${setup.path + supplier_add.parent.path + supplier_add.path}`);
  };

  return (
    <TypeProvider>
      <div>
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
          <Heading>Supplier</Heading>
          <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
            New Supplier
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
    </TypeProvider>
  );
};

export default Supplier;
