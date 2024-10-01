import React from 'react';

// @mui
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';

// @project
import { useItem } from './context';
// @icons
import { IconX } from '@tabler/icons-react';

const Tabs = () => {
  const { isSparePart, setIsSparePart, isServiceItem, setIsServiceItem, statusFilter, setStatusFilter } = useItem();

  const handleClearSparePart = () => setIsSparePart('');
  const handleClearServiceItem = () => setIsServiceItem('');
  const handleClearStatus = () => setStatusFilter('');

  return (
    <Box component={'form'} width={'100%'}>
      <Grid container spacing={1}>
        {/* Spare Part Filter */}
        <Grid size={4}>
          <FormControl fullWidth>
            <InputLabel id="spare-part-select-label">Spare Part</InputLabel>
            <Select
              labelId="spare-part-select-label"
              id="spare-part-select"
              value={isSparePart === '' ? '' : isSparePart ? 'yes' : 'no'}
              label="Spare Part"
              onChange={(e) => {
                const value = e.target.value;
                setIsSparePart(value === 'yes' ? true : value === 'no' ? false : null);
              }}
            >
              <MenuItem value={''}>All</MenuItem>
              <MenuItem value={'yes'}>Yes</MenuItem>
              <MenuItem value={'no'}>No</MenuItem>
            </Select>
            <IconButton
              onClick={handleClearSparePart}
              size="small"
              sx={{
                position: 'absolute',
                right: 25,
                top: '50%',
                transform: 'translateY(-50%)',
                visibility: isSparePart === '' ? 'hidden' : 'visible'
              }}
            >
              <IconX fontSize="small" />
            </IconButton>
          </FormControl>
        </Grid>

        {/* Service Item Filter */}
        <Grid size={4}>
          <FormControl fullWidth>
            <InputLabel id="service-item-select-label">Service Item</InputLabel>
            <Select
              labelId="service-item-select-label"
              id="service-item-select"
              value={isServiceItem === '' ? '' : isServiceItem ? 'yes' : 'no'}
              label="Service Item"
              onChange={(e) => {
                const value = e.target.value;
                setIsServiceItem(value === 'yes' ? true : value === 'no' ? false : null);
              }}
            >
              <MenuItem value={''}>All</MenuItem>
              <MenuItem value={'yes'}>Yes</MenuItem>
              <MenuItem value={'no'}>No</MenuItem>
            </Select>
            <IconButton
              onClick={handleClearServiceItem}
              size="small"
              sx={{
                position: 'absolute',
                right: 25,
                top: '50%',
                transform: 'translateY(-50%)',
                visibility: isServiceItem === '' ? 'hidden' : 'visible'
              }}
            >
              <IconX fontSize="small" />
            </IconButton>
          </FormControl>
        </Grid>

        {/* Status Filter */}
        <Grid size={4}>
          <FormControl fullWidth>
            <InputLabel id="status-select-label">Status</InputLabel>
            <Select
              labelId="status-select-label"
              id="status-select"
              value={statusFilter}
              label="Status"
              onChange={(e) => setStatusFilter(e.target.value)}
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
                visibility: statusFilter === '' ? 'hidden' : 'visible'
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
