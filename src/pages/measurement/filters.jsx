import React from 'react';

// @mui
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

// @redux
import { useDispatch, useSelector } from 'react-redux';
import { setCodeFilter, setStatusFilter, selectMeasurementFilters } from 'features/measurement/measurementSlice';

// @project
import Autocomplete from 'components/mui/autocomplete';

// @icons
import { status, measurement } from 'layouts/navigation';

const statuses = ['active', 'inActive'];

const Filter = () => {
  const dispatch = useDispatch();
  const { codeFilter, statusFilter, isPending, rawData } = useSelector(selectMeasurementFilters);

  const StatusIcon = status.icon;
  const MeasurementIcon = measurement.icon;

  return (
    <Stack direction={'row'} spacing={1}>
      <Autocomplete
        buttonProps={{
          children: 'Code',
          startIcon: <MeasurementIcon />,
          endIcon: codeFilter.length > 0 && <Chip label={codeFilter.length} size="small" color="primary" />,
        }}
        minWidth={'400px'}
        autoCompleteProps={{
          multiple: true,
          options: rawData,
          getOptionLabel: (option) => option.code,
          loading: isPending,
          value: codeFilter,
          onChange: (event, newValue) => {
            dispatch(setCodeFilter(newValue));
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