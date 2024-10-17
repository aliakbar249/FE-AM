import React from 'react';

// @mui
import Chip from '@mui/material/Chip';

// @project
import { useSafety } from './context';
import Autocomplete from 'components/mui/autocomplete';

// @icons
import { status } from 'layouts/navigation';

const statuses = ['active', 'inActive'];

const Filter = () => {
  const { statusFilter, setStatusFilter } = useSafety();

  const StatusIcon = status.icon;
  return (
    <Autocomplete
      buttonProps={{
        children: 'Status',
        startIcon: <StatusIcon />,
        endIcon: statusFilter && <Chip label={1} size="small" color="primary" />
      }}
      minWidth={'400px'}
      autoCompleteProps={{
        options: statuses,
        value: statusFilter,
        onChange: (event, newValue) => {
          setStatusFilter(newValue);
        }
      }}
    />
  );
};

export default Filter;
