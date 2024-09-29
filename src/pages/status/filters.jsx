import React from 'react';

// @mui
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';

// @project
import { useTypes } from './context';
const entities = ['location', 'asset', 'inventory'];

const Tabs = () => {
  const { entityFilter, setEntityFilter, statusFilter, setStatusFilter } = useTypes();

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
              onChange={(e) => setEntityFilter(e.target.value)}
            >
              {entities.map((option, index) => (
                <MenuItem key={index} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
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
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <MenuItem value={'active'}>Active</MenuItem>
              <MenuItem value={'inActive'}>In-Active</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Tabs;
