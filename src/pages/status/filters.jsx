import React from 'react';

// @mui
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

// @project
import { useStatus } from './context';
import Autocomplete from 'components/mui/autocomplete';

// Icons
import { IconPresentation } from '@tabler/icons-react';
import { status } from 'layouts/navigation';

const entities = ['location', 'asset', 'inventory'];
const statuses = ['active', 'inActive'];

const Filter = () => {
  const { entityFilter, setEntityFilter, statusFilter, setStatusFilter } = useStatus();
  const StatusIcon = status.icon;

  return (
    <Stack direction={'row'} spacing={1}>
      <Autocomplete
        buttonProps={{
          children: 'Entity',
          startIcon: <IconPresentation />,
          endIcon: entityFilter.length > 0 && <Chip label={entityFilter.length} size="small" color="primary" />
        }}
        minWidth={'400px'}
        autoCompleteProps={{
          multiple: true,
          options: entities,
          value: entityFilter,
          onChange: (event, newValue) => {
            setEntityFilter(newValue);
          }
        }}
      />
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
    </Stack>
  );
};

export default Filter;
