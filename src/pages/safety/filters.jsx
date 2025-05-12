import React from 'react';

// @mui
import Chip from '@mui/material/Chip';

// @redux
import { useDispatch, useSelector } from 'react-redux';
import { setStatusFilter, selectSafetyFilters } from 'features/safety/safetySlice';

// @project
import Autocomplete from 'components/mui/autocomplete';

// @icons
import { status } from 'layouts/navigation';
import { Box } from '@mui/material';

const statuses = ['active', 'inActive'];

const Filter = () => {
  const dispatch = useDispatch();
  const { statusFilter } = useSelector(selectSafetyFilters);

  const StatusIcon = status.icon;

  return (
    <Box p={2}> {/* You can adjust p={2} to any padding you need (e.g., p={3}, p={1}, etc.) */}
  <Autocomplete
    buttonProps={{
      children: 'Status',
      startIcon: <StatusIcon />,
      endIcon: statusFilter && <Chip label={1} size="small" color="primary" />,
    }}
    minWidth={'400px'}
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

export default Filter;