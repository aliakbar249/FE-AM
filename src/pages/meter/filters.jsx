import React from 'react';

// @mui
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Skeleton from '@mui/material/Skeleton';

// @project
import { meterTypeEnum, readingTypeEnum, useMeter } from './context';
import Show from 'components/utils/show';
import List from 'components/utils/list';
import useActiveUnits from 'hooks/data-hooks/useActiveUnits';

// @icons
import { IconX } from '@tabler/icons-react';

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

  const handleClearEntity = () => setUnitFilter('');
  const handleClearStatus = () => setStatusFilter('');
  const handleClearMeter = () => setMeterTypeFilter('');
  const handleClearReading = () => setReadingTypeFilter('');

  return (
    <Box component={'form'} width={'100%'}>
      <Grid container spacing={1}>
        <Grid size={6}>
          <Show>
            <Show.When isTrue={isUnitPending}>
              <Skeleton height={50} variant="rectangular" animation="wave" sx={{ borderRadius: 1 }} />
            </Show.When>
            <Show.Else>
              <FormControl fullWidth>
                <InputLabel id="unit-select-label">Unit</InputLabel>
                <Select
                  labelId="unit-select-label"
                  id="unit-select"
                  value={unitFilter}
                  label="Unit"
                  onChange={(e) => setUnitFilter(e.target.value)}
                >
                  <List
                    data={units}
                    getKey={(item) => item._id}
                    getItem={(option) => (
                      <MenuItem key={option._id} value={option._id}>
                        {option.name} ({option.code})
                      </MenuItem>
                    )}
                  />
                </Select>
                <IconButton
                  onClick={handleClearEntity}
                  size="small"
                  sx={{
                    position: 'absolute',
                    right: 25,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    visibility: unitFilter === '' ? 'hidden' : 'visible'
                  }}
                >
                  <IconX fontSize="small" />
                </IconButton>
              </FormControl>
            </Show.Else>
          </Show>
        </Grid>
        <Grid size={6}>
          <FormControl fullWidth>
            <InputLabel id="status-select-label">Meter Type</InputLabel>
            <Select
              labelId="meterType-select-label"
              id="meterType-select"
              value={meterTypeFilter}
              label="Meter Type"
              onChange={(e) => setMeterTypeFilter(e.target.value)}
            >
              <List data={meterTypeEnum} getKey={(item) => item} getItem={(item) => <MenuItem value={item}>{item}</MenuItem>} />
            </Select>
            <IconButton
              onClick={handleClearMeter}
              size="small"
              sx={{
                position: 'absolute',
                right: 25,
                top: '50%',
                transform: 'translateY(-50%)',
                visibility: meterTypeFilter === '' ? 'hidden' : 'visible'
              }}
            >
              <IconX fontSize="small" />
            </IconButton>
          </FormControl>
        </Grid>
        <Grid size={6}>
          <FormControl fullWidth>
            <InputLabel id="status-select-label">Reading Type</InputLabel>
            <Select
              labelId="readingType-select-label"
              id="readingType-select"
              value={readingTypeFilter}
              label="Reading Type"
              onChange={(e) => setReadingTypeFilter(e.target.value)}
            >
              <List data={readingTypeEnum} getKey={(item) => item} getItem={(item) => <MenuItem value={item}>{item}</MenuItem>} />
            </Select>
            <IconButton
              onClick={handleClearReading}
              size="small"
              sx={{
                position: 'absolute',
                right: 25,
                top: '50%',
                transform: 'translateY(-50%)',
                visibility: readingTypeFilter === '' ? 'hidden' : 'visible'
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

export default Filter;
