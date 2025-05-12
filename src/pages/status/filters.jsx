import React from 'react';

// @mui
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

// @redux
import { useDispatch, useSelector } from 'react-redux';
import { setEntityFilter, setStatusFilter, selectStatusFilters } from 'features/status/statusSlice';

// @project
import Autocomplete from 'components/mui/autocomplete';

// Icons
import { IconPresentation } from '@tabler/icons-react';
import { status } from 'layouts/navigation';

const entities = ['location', 'asset', 'inventory'];
const statuses = ['active', 'inActive'];

const Filter = () => {
  const dispatch = useDispatch();
  const { entityFilter, statusFilter } = useSelector(selectStatusFilters);
  const StatusIcon = status.icon;

  return (
    <Stack direction={'row'} spacing={1} padding={2}>
      <Autocomplete
        buttonProps={{
          children: 'Entity',
          startIcon: <IconPresentation />,
          endIcon: entityFilter.length > 0 && <Chip label={entityFilter.length} size="small" color="primary" />,
        }}
        minWidth={'400px'}
        autoCompleteProps={{
          multiple: true,
          options: entities,
          value: entityFilter,
          onChange: (event, newValue) => {
            dispatch(setEntityFilter(newValue));
          },
        }}
      />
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
    </Stack>
  );
};

export default Filter;