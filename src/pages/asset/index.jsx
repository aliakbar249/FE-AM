import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchAssets } from 'features/asset/assetSlice';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';

// @project
import { Heading } from 'components/heading';
import Filters from './filters';
import Table from './table';
import { assets_add } from 'layouts/navigation';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Assets = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchAssets());
  }, [dispatch]);

  const openCreateForm = () => {
    navigate(`${assets_add.parent.path + assets_add.path}`);
  };

  return (
    <div>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
        <Heading>Assets</Heading>
        <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
          New Assets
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

export default Assets;
