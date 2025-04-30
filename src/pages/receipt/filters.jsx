import React from 'react';

// @mui
import Stack from '@mui/material/Stack';

// @project
import { useReceipt } from './context';
import QuantityFilter from './components/quantity_filter';

const Filters = () => {
  const { totalStockFilter, setTotalStockFilter } = useReceipt();

  return (
    <Stack direction={'row'} spacing={1}>
      <QuantityFilter value={totalStockFilter} onChange={setTotalStockFilter} />
    </Stack>
  );
};

export default Filters;
