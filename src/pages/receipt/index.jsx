import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';

// @redux
import { useDispatch } from 'react-redux';
import { fetchReceipts } from 'features/receipt/receiptSlice';

// @project
import { Heading } from 'components/heading';
import Filters from './filters';
import { inventory, receipt_add } from 'layouts/navigation';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Receipt = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const openCreateForm = () => {
    navigate(`${inventory.path + receipt_add.parent.path + receipt_add.path}`);
  };

  // Fetch receipt data on mount
  useEffect(() => {
    dispatch(fetchReceipts());
  }, [dispatch]);

  return (
    <div>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
        <Heading>Receipt</Heading>
        <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
          New Receipt
        </Button>
      </Stack>
      <Stack mt={2}>
        <Card>
          <Divider />
          <Filters />
          <Table />
        </Card>
      </Stack>
    </div>
  );
};

export default Receipt;