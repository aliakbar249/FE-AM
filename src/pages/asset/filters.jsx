import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

// @mui
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

// @project
import useActiveMeters from 'hooks/data-hooks/useMeter';
import useActiveSafetyList from 'hooks/data-hooks/useSafety';
import useActiveTypes from 'hooks/data-hooks/useType';
import Autocomplete from 'components/mui/autocomplete';
import useActiveLocations from 'hooks/data-hooks/useLocation';
import MultiSelectWithLevels from 'components/mui/deep-multi-select';

// @icons
import { status, safety, types, meter, location } from 'layouts/navigation';

// @redux
import {
  setLocationFilter,
  setStatusFilter,
  setTypeFilter,
  setSafetyFilter,
  setMeterFilter,
  selectAssetFilters
} from 'features/asset/assetSlice';

const statuses = ['active', 'inActive'];

const Filters = () => {
  const dispatch = useDispatch();
  const {
    locationFilter,
    statusFilter,
    typeFilter,
    safetyFilter,
    meterFilter
  } = useSelector(selectAssetFilters);

  const { data: metersList, isPending: isMeterLoading } = useActiveMeters();
  const { data: safetyList, isPending: isSafetyListLoading } = useActiveSafetyList();
  const { data: typesList, isPending: isTypesLoading } = useActiveTypes();
  const { data: locationsList, isPending: isLocationLoading } = useActiveLocations();

  const StatusIcon = status.icon;
  const SafetyIcon = safety.icon;
  const TypeIcon = types.icon;
  const MeterIcon = meter.icon;
  const LocationIcon = location.icon;

  return (
    <Stack direction="row" spacing={1}>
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
          onChange: (event, newValue) => dispatch(setLocationFilter(newValue))
        }}
      />
      <Autocomplete
        buttonProps={{
          children: 'Status',
          startIcon: <StatusIcon />,
          endIcon: statusFilter && <Chip label={1} size="small" color="primary" />
        }}
        minWidth="400px"
        autoCompleteProps={{
          options: statuses,
          value: statusFilter,
          onChange: (event, newValue) => dispatch(setStatusFilter(newValue))
        }}
      />
      <Autocomplete
        buttonProps={{
          children: 'Type',
          startIcon: <TypeIcon />,
          endIcon: typeFilter.length > 0 && <Chip label={typeFilter.length} size="small" color="primary" />
        }}
        minWidth="400px"
        autoCompleteProps={{
          multiple: true,
          options: typesList,
          getOptionLabel: (option) => option.name,
          value: typeFilter,
          loading: isTypesLoading,
          onChange: (event, newValue) => dispatch(setTypeFilter(newValue))
        }}
      />
      <Autocomplete
        buttonProps={{
          children: 'Safety',
          startIcon: <SafetyIcon />,
          endIcon: safetyFilter.length > 0 && <Chip label={safetyFilter.length} size="small" color="primary" />
        }}
        minWidth="400px"
        autoCompleteProps={{
          multiple: true,
          options: safetyList,
          getOptionLabel: (option) => option.name,
          value: safetyFilter,
          loading: isSafetyListLoading,
          onChange: (event, newValue) => dispatch(setSafetyFilter(newValue))
        }}
      />
      <Autocomplete
        buttonProps={{
          children: 'Meter',
          startIcon: <MeterIcon />,
          endIcon: meterFilter.length > 0 && <Chip label={meterFilter.length} size="small" color="primary" />
        }}
        minWidth="400px"
        autoCompleteProps={{
          multiple: true,
          options: metersList,
          getOptionLabel: (option) => option.name,
          value: meterFilter,
          loading: isMeterLoading,
          onChange: (event, newValue) => dispatch(setMeterFilter(newValue))
        }}
      />
    </Stack>
  );
};

export default Filters;
