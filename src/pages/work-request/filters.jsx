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
import useActiveAssets from 'hooks/data-hooks/useAssets';
import MultiSelectWithLevels from 'components/mui/deep-multi-select';
import {
  setLocationFilter,
  setStatusFilter,
  setPriorityFilter,
  setAssetFilter,
  selectWorkRequestFilters
} from 'features/work-request/workRequestSlice';
// @icons
import { status, types, location, assets } from 'layouts/navigation';
import { IconCube } from '@tabler/icons-react';
const statuses = ['active', 'inActive'];
const Filters = () => {
  const dispatch = useDispatch();
  const { data: safetyList, isPending: isSafetyListLoading } = useActiveSafetyList();
  const { data: typesList, isPending: isTypesLoading } = useActiveTypes();
  const { data: locationsList, isPending: isLocationLoading } = useActiveLocations();
  const { data: assetsList, isPending: isAssetsLoading } = useActiveAssets();
  const {
    statusFilter,
    priorityFilter,
    locationFilter,
    assetFilter
  } = useSelector(selectWorkRequestFilters);
  const StatusIcon = status.icon;
  const TypeIcon = types.icon;
  const LocationIcon = location.icon;
  const AssetIcon = assets.icon || IconCube;
  return (
    <Stack direction={'row'} spacing={1} padding={2}>
      <Autocomplete
        buttonProps={{
          children: 'Asset',
          startIcon: <AssetIcon />,
          endIcon: assetFilter.length > 0 && <Chip label={assetFilter.length} size="small" color="primary" />
        }}
        minWidth={'400px'}
        autoCompleteProps={{
          multiple: true,
          options: assetsList?.map(a => ({ label: a.assetName, value: a._id })) || [],
          value: assetsList?.filter(a => assetFilter.includes(a._id)).map(a => ({ label: a.assetName, value: a._id })) || [],
          onChange: (event, newValue) => {
            dispatch(setAssetFilter(newValue.map(v => v.value)));
          },
          loading: isAssetsLoading,
        }}
      />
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
            dispatch(setStatusFilter(newValue));
          }
        }}
      />
      <Autocomplete
        buttonProps={{
          children: 'Priority',
          startIcon: <TypeIcon />,
          endIcon: priorityFilter.length > 0 && <Chip label={priorityFilter.length} size="small" color="primary" />
        }}
        minWidth={'400px'}
        autoCompleteProps={{
          multiple: true,
          options: ['none', 'L', 'M', 'H'],
          value: priorityFilter,
          onChange: (event, newValue) => {
            dispatch(setPriorityFilter(newValue));
          }
        }}
      />
    </Stack>
  );
};
export default Filters;