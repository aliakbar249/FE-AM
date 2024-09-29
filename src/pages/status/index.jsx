import React, { useState } from 'react';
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
import { status_add } from 'layouts/navigation';
import StatusProvider from './context';
import Table from './table';
import Modal from 'components/mui/modal';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Status = () => {
  const navigate = useNavigate();
  const [createFormVisbility, setCreateFormVisibility] = useState(false);

  const openCreateForm = () => {
    navigate(`/minimal${status_add.parent.path + status_add.path}`);
  };
  const closeCreateForm = () => setCreateFormVisibility(false);

  return (
    <StatusProvider>
      <div>
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
          <Heading>Status</Heading>
          <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
            Status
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
        <Modal open={createFormVisbility} onClose={closeCreateForm} />
      </div>
    </StatusProvider>
  );
};

export default Status;
