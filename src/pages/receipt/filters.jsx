import React from 'react';

// @mui
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';

// @redux
import { useDispatch, useSelector } from 'react-redux';
import { setEntityFilter, setStatusFilter, selectReceiptFilters } from 'features/receipt/receiptSlice';

// @icons
import { IconX } from '@tabler/icons-react';

const entities = ['location', 'asset', 'inventory'];

const Tabs = () => {
  const dispatch = useDispatch();
  const { entityFilter, statusFilter } = useSelector(selectReceiptFilters);

  const handleClearEntity = () => dispatch(setEntityFilter(''));
  const handleClearStatus = () => dispatch(setStatusFilter(''));

  return (
    <Box component={'form'} width={'100%'}>
      <Grid container spacing={1}>
        <Grid size={6}>
          <FormControl fullWidth>
            <InputLabel id="entity-select-label">Entity</InputLabel>
            <Select
              labelId="entity-select-label"
              id="entity-select"
              value={entityFilter}
              label="Entity"
              onChange={(e) => dispatch(setEntityFilter(e.target.value))}
            >
              {entities.map((option, index) => (
                <MenuItem key={index} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
            <IconButton
              onClick={handleClearEntity}
              size="small"
              sx={{
                position: 'absolute',
                right: 25,
                top: '50%',
                transform: 'translateY(-50%)',
                visibility: entityFilter === '' ? 'hidden' : 'visible',
              }}
            >
              <IconX fontSize="small" />
            </IconButton>
          </FormControl>
        </Grid>
        <Grid size={6}>
          <FormControl fullWidth>
            <InputLabel id="status-select-label">Status</InputLabel>
            <Select
              labelId="status-select-label"
              id="status-select"
              value={statusFilter}
              label="Status"
              onChange={(e) => dispatch(setStatusFilter(e.target.value))}
            >
              <MenuItem value={'active'}>Active</MenuItem>
              <MenuItem value={'inActive'}>In-Active</MenuItem>
            </Select>
            <IconButton
              onClick={handleClearStatus}
              size="small"
              sx={{
                position: 'absolute',
                right: 25,
                top: '50%',
                transform: 'translateY(-50%)',
                visibility: statusFilter === '' ? 'hidden' : 'visible',
              }}
            >
              <IconX fontSize="small" />
            </IconButton>
          </FormControl>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Tabs;