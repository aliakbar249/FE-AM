import React from 'react';

// @mui
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

// @project
import useActiveMeters from 'hooks/data-hooks/useMeter';
import useActiveSafetyList from 'hooks/data-hooks/useSafety';
import useActiveTypes from 'hooks/data-hooks/useType';
import { useLocation } from './context';

// @icons
import Autocomplete from 'components/mui/autocomplete';
import { meter, safety, status } from 'layouts/navigation';

const statuses = ['active', 'inActive'];

const Filters = () => {
  const { data: metersList, isPending: isMeterLoading } = useActiveMeters();
  const { data: safetyList, isPending: isSafetyListLoading } = useActiveSafetyList();
  const { data: typesList, isPending: isTypesLoading } = useActiveTypes();

  const { setMeterFilter, meterFilter, typeFilter, setTypeFilter, setStatusFilter, statusFilter, safetyFilter, setSafetyFilter } =
    useLocation();

  const SafetyIcon = safety.icon;
  const MeterIcon = meter.icon;
  const StatusIcon = status.icon;

  return (
    <Stack direction={'row'} spacing={1}>
      <Autocomplete
        buttonProps={{
          children: 'Types',
          startIcon: <SafetyIcon />,
          endIcon: typeFilter.length > 0 && <Chip label={typeFilter.length} size="small" color="primary" />
        }}
        minWidth={'400px'}
        autoCompleteProps={{
          multiple: true,
          options: typesList,
          getOptionLabel: (option) => option.name,
          value: typeFilter,
          loading: isTypesLoading,
          onChange: (event, newValue) => {
            setTypeFilter(newValue);
          }
        }}
      />

      <Autocomplete
        buttonProps={{
          children: 'Safety',
          startIcon: <SafetyIcon />,
          endIcon: safetyFilter.length > 0 && <Chip label={safetyFilter.length} size="small" color="primary" />
        }}
        minWidth={'400px'}
        autoCompleteProps={{
          multiple: true,
          options: safetyList,
          getOptionLabel: (option) => option.name,
          value: safetyFilter,
          loading: isSafetyListLoading,
          onChange: (event, newValue) => {
            setSafetyFilter(newValue);
          }
        }}
      />
      <Autocomplete
        buttonProps={{
          children: 'Meter',
          startIcon: <MeterIcon />,
          endIcon: meterFilter.length > 0 && <Chip label={meterFilter.length} size="small" color="primary" />
        }}
        minWidth={'400px'}
        autoCompleteProps={{
          multiple: true,
          options: metersList,
          getOptionLabel: (option) => option.name,
          value: meterFilter,
          loading: isMeterLoading,
          onChange: (event, newValue) => {
            setMeterFilter(newValue);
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

export default Filters;
