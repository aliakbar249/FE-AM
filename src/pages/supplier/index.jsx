import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';

// @redux
import { useDispatch, useSelector } from 'react-redux';
import { fetchSuppliers, selectSupplierLoading } from 'features/supplier/supplierSlice';

// @project
import { Heading } from 'components/heading';
import Filters from './filters';
import { supplier_add } from 'layouts/navigation';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Supplier = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isLoading = useSelector(selectSupplierLoading);

  const openCreateForm = () => {
    navigate(`${supplier_add.parent.path + supplier_add.path}`);
  };

  // Fetch supplier data on mount
  useEffect(() => {
    console.log('Dispatching fetchSuppliers...');
    dispatch(fetchSuppliers());
  }, [dispatch]);

  return (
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
          <Table isLoading={isLoading} />
        </Card>
      </Stack>
    </div>
  );
};

export default Supplier;