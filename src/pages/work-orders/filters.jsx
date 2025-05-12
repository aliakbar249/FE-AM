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
  selectWorkOrdersFilters,
  selectWorkOrders
} from 'features/workOrders/workOrdersSlice';

// @icons
import { IconClipboardText, IconAlertTriangle, IconCheck } from '@tabler/icons-react';

const workOrderStatuses = [
  { name: 'Pending', value: 'pending' },
  { name: 'In Progress', value: 'inProgress' },
  { name: 'Completed', value: 'completed' }
];

const Filters = () => {
  const dispatch = useDispatch();
  const data = useSelector(selectWorkOrders);
  
  const {
    codeFilter,
    priorityFilter,
    statusFilter
  } = useSelector(selectWorkOrdersFilters);

  // Extract unique work order numbers from raw data
  const uniqueWorkOrderNumbers = React.useMemo(() => {
    if (!data) return [];
    return [...new Set(data.map((item) => item.workorder_no))].map((code) => ({ code }));
  }, [data]);

  // Extract unique priorities from raw data
  const uniquePriorities = React.useMemo(() => {
    if (!data) return [];
    return [...new Set(data.map((item) => item.priority))].map((priority) => ({ name: priority }));
  }, [data]);

  return (
    <Stack direction="row" spacing={1} padding={2}>
      <Autocomplete
        buttonProps={{
          children: 'Code',
          startIcon: <IconClipboardText />,
          endIcon: codeFilter?.length > 0 && <Chip label={codeFilter.length} size="small" color="primary" />
        }}
        minWidth="400px"
        autoCompleteProps={{
          multiple: true,
          options: uniqueWorkOrderNumbers,
          getOptionLabel: (option) => option?.code || '',
          value: codeFilter || [],
          onChange: (event, newValue) => {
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
          options: workOrderStatuses,
          getOptionLabel: (option) => option?.name || '',
          value: workOrderStatuses.find(s => s.value === statusFilter) || null,
          onChange: (event, newValue) => {
            dispatch(setStatusFilter(newValue?.value || ''));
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
          options: uniquePriorities,
          getOptionLabel: (option) => option?.name || '',
          value: priorityFilter || [],
          onChange: (event, newValue) => {
            dispatch(setPriorityFilter(newValue));
          }
        }}
      />
    </Stack>
  );
};

export default Filters;