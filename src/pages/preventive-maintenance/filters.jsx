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
  setGeneratedStatusFilter,
  selectPreventiveMaintenanceFilters,
  selectPreventiveMaintenanceData
} from 'features/preventive-maintenance/preventiveMaintenanceSlice';

// @icons
import { IconClipboardText, IconAlertTriangle, IconCheck } from '@tabler/icons-react';

const generatedStatuses = [
  { name: 'Generated', value: 'generated' },
  { name: 'Not Generated', value: 'not_generated' }
];

const Filters = () => {
  const dispatch = useDispatch();
  const data = useSelector(selectPreventiveMaintenanceData);
  
  const {
    codeFilter,
    priorityFilter,
    generatedStatusFilter
  } = useSelector(selectPreventiveMaintenanceFilters);

  // Extract unique PM numbers from raw data
  const uniquePMNumbers = React.useMemo(() => {
    if (!data) return [];
    return [...new Set(data.map((item) => item.pm_no))].map((code) => ({ code }));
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
          children: 'PM Code',
          startIcon: <IconClipboardText />,
          endIcon: codeFilter?.length > 0 && <Chip label={codeFilter.length} size="small" color="primary" />
        }}
        minWidth="400px"
        autoCompleteProps={{
          multiple: true,
          options: uniquePMNumbers,
          getOptionLabel: (option) => option?.code || '',
          value: codeFilter || [],
          onChange: (event, newValue) => {
            dispatch(setCodeFilter(newValue));
          }
        }}
      />
      <Autocomplete
        buttonProps={{
          children: 'Generated Status',
          startIcon: <IconCheck />,
          endIcon: generatedStatusFilter && <Chip label={1} size="small" color="primary" />
        }}
        minWidth="400px"
        autoCompleteProps={{
          options: generatedStatuses,
          getOptionLabel: (option) => option?.name || '',
          value: generatedStatuses.find(s => s.value === generatedStatusFilter) || null,
          onChange: (event, newValue) => {
            dispatch(setGeneratedStatusFilter(newValue?.value || ''));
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
