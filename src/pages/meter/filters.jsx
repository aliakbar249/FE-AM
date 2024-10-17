import React from 'react';

// @mui
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

// @project
import { meterTypeEnum, readingTypeEnum, useMeter } from './context';
import useActiveUnits from 'hooks/data-hooks/useActiveUnits';
import Autocomplete from 'components/mui/autocomplete';

// @icons
import { IconAtom2, IconSortAscending } from '@tabler/icons-react';
import { meter, status } from 'layouts/navigation';

const statuses = ['active', 'inActive'];

const Filter = () => {
  const {
    unitFilter,
    setUnitFilter,
    statusFilter,
    setStatusFilter,
    readingTypeFilter,
    setReadingTypeFilter,
    meterTypeFilter,
    setMeterTypeFilter
  } = useMeter();
  const { data: units, isPending: isUnitPending } = useActiveUnits();

  const MeterIcon = meter.icon;
  const StatusIcon = status.icon;

  return (
    <>
      <Stack direction={'row'} spacing={1}>
        <Autocomplete
          buttonProps={{
            children: 'Unit',
            startIcon: <IconAtom2 />,
            endIcon: unitFilter.length > 0 && <Chip label={unitFilter.length} size="small" color="primary" />
          }}
          minWidth={'400px'}
          autoCompleteProps={{
            multiple: true,
            options: units,
            loading: isUnitPending,
            getOptionLabel: (option) => `${option.name} (${option.code})`,
            value: unitFilter,
            onChange: (event, newValue) => {
              setUnitFilter(newValue);
            }
          }}
        />
        <Autocomplete
          buttonProps={{
            children: 'Meter Type',
            startIcon: <MeterIcon />,
            endIcon: meterTypeFilter && <Chip label={1} size="small" color="primary" />
          }}
          minWidth={'400px'}
          autoCompleteProps={{
            options: meterTypeEnum,
            value: meterTypeFilter,
            onChange: (event, newValue) => {
              setMeterTypeFilter(newValue);
            }
          }}
        />
        <Autocomplete
          buttonProps={{
            children: 'Reading Type',
            startIcon: <IconSortAscending />,
            endIcon: readingTypeFilter && <Chip label={1} size="small" color="primary" />
          }}
          minWidth={'400px'}
          autoCompleteProps={{
            options: readingTypeEnum,
            value: readingTypeFilter,
            onChange: (event, newValue) => {
              setReadingTypeFilter(newValue);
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
    </>
  );
};

export default Filter;
