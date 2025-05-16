import React from 'react';

// @mui
import Chip from '@mui/material/Chip';

// @redux
import { useDispatch, useSelector } from 'react-redux';
import { setStatusFilter, selectStoreFilters } from 'features/store/storeSlice';

// @project
import Autocomplete from 'components/mui/autocomplete';

// @icons
import { status } from 'layouts/navigation';
import { Box } from '@mui/material';

const statuses = ['active', 'inActive'];

const Filters = () => {
  const dispatch = useDispatch();
  const { statusFilter } = useSelector(selectStoreFilters);

  const StatusIcon = status.icon;

  return (
    <Box sx={{ p: 2 }}>
  <Autocomplete
    buttonProps={{
      children: 'Status',
      startIcon: <StatusIcon />,
      endIcon: statusFilter && <Chip label={1} size="small" color="primary" />,
    }}
    minWidth="400px"
    autoCompleteProps={{
      options: statuses,
      value: statusFilter,
      onChange: (event, newValue) => {
        dispatch(setStatusFilter(newValue));
      },
    }}
  />
</Box>

  );
};

export default Filters;