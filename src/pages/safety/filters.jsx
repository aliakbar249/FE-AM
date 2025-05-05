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

const statuses = ['active', 'inActive'];

const Filter = () => {
  const dispatch = useDispatch();
  const { statusFilter } = useSelector(selectSafetyFilters);

  const StatusIcon = status.icon;

  return (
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
  );
};

export default Filter;