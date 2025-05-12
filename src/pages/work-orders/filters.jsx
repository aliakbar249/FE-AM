import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

// @mui
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

// @project
import Autocomplete from 'components/mui/autocomplete';
import {
  setCodeFilter,
  setPriorityFilter,
  setStatusFilter,
  selectWorkOrdersFilters
} from 'features/workOrders/workOrdersSlice';
import useWorkOrderFilters from 'hooks/data-hooks/useWorkOrderFilters';

// @icons
import { IconClipboardText, IconAlertTriangle, IconCheck } from '@tabler/icons-react';

const Filters = () => {
  const dispatch = useDispatch();
  const { statuses, codeOptions, priorities, isPending } = useWorkOrderFilters();
  
  const {
    codeFilter,
    priorityFilter,
    statusFilter
  } = useSelector(selectWorkOrdersFilters);

  return (
    <Stack direction="row" spacing={1}>
      <Autocomplete
        buttonProps={{
          children: 'Code',
          startIcon: <IconClipboardText />,
          endIcon: codeFilter?.length > 0 && <Chip label={codeFilter.length} size="small" color="primary" />
        }}
        minWidth="400px"
        autoCompleteProps={{
          multiple: true,
          options: codeOptions || [],
          getOptionLabel: (option) => option,
          value: codeFilter || [],
          loading: isPending,
          onChange: (event, newValue) => {
            console.log('Code filter changed:', newValue);
            dispatch(setCodeFilter(newValue));
          }
        }}
      />
      <Autocomplete
        buttonProps={{
          children: 'Status',
          startIcon: <IconCheck />,
          endIcon: statusFilter && <Chip label={1} size="small" color="primary" />
        }}
        minWidth="400px"
        autoCompleteProps={{
          options: statuses || [],
          getOptionLabel: (option) => option.name,
          value: statusFilter || '',
          loading: isPending,
          onChange: (event, newValue) => {
            console.log('Status filter changed:', newValue);
            dispatch(setStatusFilter(newValue));
          }
        }}
      />
      <Autocomplete
        buttonProps={{
          children: 'Priority',
          startIcon: <IconAlertTriangle />,
          endIcon: priorityFilter?.length > 0 && <Chip label={priorityFilter.length} size="small" color="primary" />
        }}
        minWidth="400px"
        autoCompleteProps={{
          multiple: true,
          options: priorities || [],
          getOptionLabel: (option) => option.name,
          value: priorityFilter || [],
          onChange: (event, newValue) => {
            console.log('Priority filter changed:', newValue);
            dispatch(setPriorityFilter(newValue));
          }
        }}
      />
    </Stack>
  );
};

export default Filters;