import React from 'react';

// @mui
import Stack from '@mui/material/Stack';

// @redux
import { useDispatch, useSelector } from 'react-redux';
import { setTotalStockFilter, selectReceiptFilters } from 'features/receipt/receiptSlice';

// @project
import QuantityFilter from './components/quantity_filter';

const Filters = () => {
  const dispatch = useDispatch();
  const { totalStockFilter } = useSelector(selectReceiptFilters);

  return (
    <Stack direction={'row'} spacing={1} padding={2}>
      {/* Quantity Filter */}
      <QuantityFilter 
        value={totalStockFilter} 
        onChange={(value) => dispatch(setTotalStockFilter(value))} 
      />
    </Stack>
  );
};

export default Filters;
