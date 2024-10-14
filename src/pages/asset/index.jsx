import React from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
// import CardContent from '@mui/material/CardContent';
// import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';

// @project
import { Heading } from 'components/heading';
// import Filters from './filters';
import Table from './table';
import { assets_add } from 'layouts/navigation';
import AssetsProvider from './context';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Assets = () => {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`/minimal${assets_add.parent.path + assets_add.path}`);
  };
  return (
    <AssetsProvider>
      <div>
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
          <Heading>Assets</Heading>
          <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
            New Assets
          </Button>
        </Stack>
        <Stack mt={2}>
          <Card>
            {/* <CardHeader subheader="Filters" />
            <CardContent>
              <Filters />
            </CardContent> */}
            <Divider />
            <Table />
          </Card>
        </Stack>
      </div>
    </AssetsProvider>
  );
};

export default Assets;
