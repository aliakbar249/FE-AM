import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';

// @redux
import { useDispatch } from 'react-redux';
import { fetchItems } from 'features/item/itemSlice';

// @project
import { Heading } from 'components/heading';
import Filters from './filters';
import { inventory, item_add } from 'layouts/navigation';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Item = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const openCreateForm = () => {
    navigate(`${inventory.path + item_add.parent.path + item_add.path}`);
  };

  // Fetch item data on mount
  useEffect(() => {
    dispatch(fetchItems());
  }, [dispatch]);

  return (
    <div>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
        <Heading>Item</Heading>
        <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
          New Item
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

export default Item;