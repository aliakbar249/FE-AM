import React from 'react';

// @mui
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

// @project
import useActiveMeters from 'hooks/data-hooks/useMeter';
import useActiveSafetyList from 'hooks/data-hooks/useSafety';
import useActiveTypes from 'hooks/data-hooks/useType';
import Autocomplete from 'components/mui/autocomplete';

// @icons
import { meter, safety, status } from 'layouts/navigation';

// @redux
import { useDispatch, useSelector } from 'react-redux';
import {
  setMeterFilter,
  setSafetyFilter,
  setTypeFilter,
  setStatusFilter,
  selectLocationFilters,
} from 'features/locations/locationsSlice';

const statuses = ['active', 'inActive'];

const Filters = () => {
  const dispatch = useDispatch();

  const { meterFilter, safetyFilter, typeFilter, statusFilter } = useSelector(selectLocationFilters);

  const { data: metersList, isPending: isMeterLoading } = useActiveMeters();
  const { data: safetyList, isPending: isSafetyListLoading } = useActiveSafetyList();
  console.log("UseSafetyHook", safetyList)

  const { data: typesList, isPending: isTypesLoading } = useActiveTypes();

  const SafetyIcon = safety.icon;
  const MeterIcon = meter.icon;
  const StatusIcon = status.icon;

  return (
    <Stack direction="row" spacing={1}>
      <Autocomplete
        buttonProps={{
          children: 'Types',
          startIcon: <SafetyIcon />,
          endIcon: typeFilter.length > 0 && <Chip label={typeFilter.length} size="small" color="primary" />,
        }}
        minWidth="400px"
        autoCompleteProps={{
          multiple: true,
          options: typesList,
          getOptionLabel: (option) => option.name,
          value: typeFilter,
          loading: isTypesLoading,
          onChange: (event, newValue) => dispatch(setTypeFilter(newValue)),
        }}
      />

      <Autocomplete
        buttonProps={{
          children: 'Safety',
          startIcon: <SafetyIcon />,
          endIcon: safetyFilter.length > 0 && <Chip label={safetyFilter.length} size="small" color="primary" />,
        }}
        minWidth="400px"
        autoCompleteProps={{
          multiple: true,
          options: safetyList,
          getOptionLabel: (option) => option.name,
          value: safetyFilter,
          loading: isSafetyListLoading,
          onChange: (event, newValue) => dispatch(setSafetyFilter(newValue)),
        }}
      />

      <Autocomplete
        buttonProps={{
          children: 'Meter',
          startIcon: <MeterIcon />,
          endIcon: meterFilter.length > 0 && <Chip label={meterFilter.length} size="small" color="primary" />,
        }}
        minWidth="400px"
        autoCompleteProps={{
          multiple: true,
          options: metersList,
          getOptionLabel: (option) => option.name,
          value: meterFilter,
          loading: isMeterLoading,
          onChange: (event, newValue) => dispatch(setMeterFilter(newValue)),
        }}
      />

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
          onChange: (event, newValue) => dispatch(setStatusFilter(newValue)),
        }}
      />
    </Stack>
  );
};

export default Filters;