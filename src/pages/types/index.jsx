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
import { type_add } from 'layouts/navigation';
import TypeProvider from './context';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Types = () => {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`/minimal${type_add.parent.path + type_add.path}`);
  };

  return (
    <TypeProvider>
      <div>
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
          <Heading>Types</Heading>
          <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
            Types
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
    </TypeProvider>
  );
};

export default Types;
