import React from 'react';

// @mui
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

// @redux
import { useDispatch, useSelector } from 'react-redux';
import { setStatusFilter, setIsSparePart, setIsServiceItem, selectItemFilters } from 'features/item/itemSlice';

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

  const handleSparePartChange = (newValue) => {
    dispatch(setIsSparePart(newValue));
  };

  const handleServiceItemChange = (newValue) => {
    dispatch(setIsServiceItem(newValue));
  };

  return (
    <Stack direction={'row'} spacing={1} padding={2}>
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
        setValue={handleSparePartChange}
        label="is Spare Part"
        onClick={(e) => {
          // Prevent default to avoid double handling
          e.preventDefault();
          handleSparePartChange(!isSparePart);
        }}
      />
      <ButtonStyleSwitch
        value={isServiceItem}
        setValue={handleServiceItemChange}
        label="is Service Item"
        onClick={(e) => {
          // Prevent default to avoid double handling
          e.preventDefault();
          handleServiceItemChange(!isServiceItem);
        }}
      />
    </Stack>
  );
};

export default Filters;