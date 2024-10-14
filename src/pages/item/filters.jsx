import React from 'react';

// @mui
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

// @project
import { useItem } from './context';
import Autocomplete from 'components/mui/autocomplete';
import ButtonStyleSwitch from 'components/mui/button-style-switch';

// @icons
import { status } from 'layouts/navigation';

const statuses = ['active', 'inActive'];

const Filters = () => {
  const { isSparePart, setIsSparePart, isServiceItem, setIsServiceItem, statusFilter, setStatusFilter } = useItem();

  const StatusIcon = status.icon;

  return (
    <Box component={'form'} width={'100%'}>
      <Stack direction={'row'} spacing={1}>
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
        <ButtonStyleSwitch value={isSparePart} setValue={setIsSparePart} label="is Spare Part" />
        <ButtonStyleSwitch value={isServiceItem} setValue={setIsServiceItem} label="is Service Item" />
      </Stack>
    </Box>
  );
};

export default Filters;
