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
import { inventory, store_add } from 'layouts/navigation';
import StoreProvider from './context';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Store = () => {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`${inventory.path + store_add.parent.path + store_add.path}`);
  };

  return (
    <StoreProvider>
      <div>
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
          <Heading>Store</Heading>
          <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
            New Store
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
    </StoreProvider>
  );
};

export default Store;
