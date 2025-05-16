import React from 'react';

// @mui
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

// @redux
import { useDispatch, useSelector } from 'react-redux';
import { setStatusFilter, selectSupplierFilters } from 'features/supplier/supplierSlice';

// @project
import countries from 'utils/country.json';
import Autocomplete from 'components/mui/autocomplete';

// @icons
import { IconWorld } from '@tabler/icons-react';
import { status } from 'layouts/navigation';

const statuses = ['active', 'inActive'];

const Filters = () => {
  const dispatch = useDispatch();
  const { countryFilter = [], statusFilter = '' } = useSelector(selectSupplierFilters); // Add fallbacks

  const StatusIcon = status.icon;

  return (
    <Box component={'form'} width={'100%'}>
      <Stack direction={'row'} spacing={1} padding={2}>
        <Autocomplete
          buttonProps={{
            children: 'Country',
            startIcon: <IconWorld />,
            endIcon: countryFilter.length > 0 && <Chip label={countryFilter.length} size="small" color="primary" />,
          }}
          minWidth={'400px'}
          autoCompleteProps={{
            multiple: true,
            getOptionLabel: (option) => option.name,
            options: countries,
            value: countryFilter,
            onChange: (event, newValue) => {
              dispatch({ type: 'supplier/setCountryFilter', payload: newValue });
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
    </Box>
  );
};

export default Filters;