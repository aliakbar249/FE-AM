import React from 'react';

// @mui
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

// @redux
import { useDispatch, useSelector } from 'react-redux';
import { setStatusFilter, setIsSparePart, setIsServiceItem, selectItemFilters } from 'features/item/itemslice';

// @project
import Autocomplete from 'components/mui/autocomplete';
import ButtonStyleSwitch from 'components/mui/button-style-switch';

// @icons
import { status } from 'layouts/navigation';

const statuses = ['active', 'inActive'];

const Filters = () => {
  const dispatch = useDispatch();
  const { isSparePart, isServiceItem, statusFilter } = useSelector(selectItemFilters);

  const StatusIcon = status.icon;

  return (
    <Stack direction={'row'} spacing={1}>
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
      <ButtonStyleSwitch
        value={isSparePart}
        setValue={(newValue) => dispatch(setIsSparePart(newValue))}
        label="is Spare Part"
      />
      <ButtonStyleSwitch
        value={isServiceItem}
        setValue={(newValue) => dispatch(setIsServiceItem(newValue))}
        label="is Service Item"
      />
    </Stack>
  );
};

export default Filters;