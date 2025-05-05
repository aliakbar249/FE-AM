import React from 'react';

// @mui
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

// @project
import { meterTypeEnum, readingTypeEnum } from 'features/meter/meterSlice';
import useActiveUnits from 'hooks/data-hooks/useActiveUnits';
import Autocomplete from 'components/mui/autocomplete';

// @icons
import { IconAtom2, IconSortAscending } from '@tabler/icons-react';
import { meter, status } from 'layouts/navigation';

// @redux
import { useSelector, useDispatch } from 'react-redux';
import {
  setUnitFilter,
  setMeterTypeFilter,
  setReadingTypeFilter,
  setStatusFilter,
  selectUnitFilter,
  selectMeterTypeFilter,
  selectReadingTypeFilter,
  selectStatusFilter,
} from 'features/meter/meterSlice';

const statuses = ['active', 'inActive'];

const Filter = () => {
  const dispatch = useDispatch();

  // Selectors from Redux store
  const unitFilter = useSelector(selectUnitFilter);
  const meterTypeFilter = useSelector(selectMeterTypeFilter);
  const readingTypeFilter = useSelector(selectReadingTypeFilter);
  const statusFilter = useSelector(selectStatusFilter);

  const { data: units, isPending: isUnitPending } = useActiveUnits();

  const MeterIcon = meter.icon;
  const StatusIcon = status.icon;

  // Debugging logs to verify filter values
  console.log('Unit Filter:', unitFilter);
  console.log('Meter Type Filter:', meterTypeFilter);
  console.log('Reading Type Filter:', readingTypeFilter);
  console.log('Status Filter:', statusFilter);

  return (
    <Stack direction="row" spacing={1}>
      <Autocomplete
        buttonProps={{
          children: 'Unit',
          startIcon: <IconAtom2 />,
          endIcon: unitFilter.length > 0 && <Chip label={unitFilter.length} size="small" color="primary" />,
        }}
        minWidth="400px"
        autoCompleteProps={{
          multiple: true,
          options: units,
          loading: isUnitPending,
          getOptionLabel: (option) => `${option.name} (${option.code})`,
          value: unitFilter,
          onChange: (event, newValue) => {
            console.log('Unit Filter Changed:', newValue);
            dispatch(setUnitFilter(newValue));
          },
        }}
      />

      <Autocomplete
        buttonProps={{
          children: 'Meter Type',
          startIcon: <MeterIcon />,
          endIcon: meterTypeFilter && <Chip label={1} size="small" color="primary" />,
        }}
        minWidth="400px"
        autoCompleteProps={{
          options: meterTypeEnum,
          value: meterTypeFilter,
          onChange: (event, newValue) => {
            console.log('Meter Type Filter Changed:', newValue);
            dispatch(setMeterTypeFilter(newValue));
          },
        }}
      />

      <Autocomplete
        buttonProps={{
          children: 'Reading Type',
          startIcon: <IconSortAscending />,
          endIcon: readingTypeFilter && <Chip label={1} size="small" color="primary" />,
        }}
        minWidth="400px"
        autoCompleteProps={{
          options: readingTypeEnum,
          value: readingTypeFilter,
          onChange: (event, newValue) => {
            console.log('Reading Type Filter Changed:', newValue);
            dispatch(setReadingTypeFilter(newValue));
          },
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
          onChange: (event, newValue) => {
            console.log('Status Filter Changed:', newValue);
            dispatch(setStatusFilter(newValue));
          },
        }}
      />
    </Stack>
  );
};

export default Filter;