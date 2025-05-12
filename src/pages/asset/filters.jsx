import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

// @mui
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

// @project
import useActiveSafetyList from 'hooks/data-hooks/useSafety';
import useActiveTypes from 'hooks/data-hooks/useType';
import Autocomplete from 'components/mui/autocomplete';
import useActiveLocations from 'hooks/data-hooks/useLocation';
import MultiSelectWithLevels from 'components/mui/deep-multi-select';
import {
  setCodeFilter,
  setPriorityFilter,
  setStatusFilter,
} from 'features/workOrders/workOrdersSlice';

// @icons
import { status, safety, types, location } from 'layouts/navigation';
import { IconClipboardText, IconAlertTriangle, IconCheck } from '@tabler/icons-react'; // use these icons


const Filters = () => {
  const dispatch = useDispatch();
  const { data: safetyList, isPending: isSafetyListLoading } = useActiveSafetyList();
  const { data: typesList, isPending: isTypesLoading } = useActiveTypes();
  const { data: locationsList, isPending: isLocationLoading } = useActiveLocations();

  const {
    typeFilter,
    statusFilter,
    safetyFilter,
    locationFilter
  } = useSelector(selectAssetFilters);

  const StatusIcon = status.icon;
  const SafetyIcon = safety.icon;
  const TypeIcon = types.icon;
  const LocationIcon = location.icon;

  return (
    <Stack direction={'row'} spacing={1}>
      <MultiSelectWithLevels
        buttonProps={{
          children: 'Location',
          startIcon: <LocationIcon />,
          endIcon: locationFilter.length > 0 && <Chip label={locationFilter.length} size="small" color="primary" />
        }}
        loading={isLocationLoading}
        autoCompleteProps={{
          options: locationsList,
          value: locationFilter,
          onChange: (event, newValue) => {
            console.log('Location filter changed:', newValue);
            dispatch(setLocationFilter(newValue));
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
            console.log('Status filter changed:', newValue);
            dispatch(setStatusFilter(newValue));
          }
        }}
      />
      <Autocomplete
        buttonProps={{
          children: 'Type',
          startIcon: <TypeIcon />,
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
            console.log('Type filter changed:', newValue);
            dispatch(setTypeFilter(newValue));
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
            console.log('Safety filter changed:', newValue);
            dispatch(setSafetyFilter(newValue));
          }
        }}
      />
    </Stack>
  );
};

export default Filters;