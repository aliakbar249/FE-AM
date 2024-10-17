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
import { type_add, configuration } from 'layouts/navigation';
import TypeProvider from './context';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Types = () => {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`${configuration.path + type_add.parent.path + type_add.path}`);
  };

  return (
    <TypeProvider>
      <div>
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
          <Heading>Types</Heading>
          <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
            New Types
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

export default Types;
