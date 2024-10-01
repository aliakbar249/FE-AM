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
import useActiveMeters from 'hooks/data-hooks/useMeter';
import useActiveSafetyList from 'hooks/data-hooks/useSafety';
import useActiveTypes from 'hooks/data-hooks/useType';
import Show from 'components/utils/show';
import FormFieldSkeleton from 'components/form-fields/form-field-skeleton';
import { useLocation } from './context';

// @icons
import { IconX } from '@tabler/icons-react';

const Filters = () => {
  const { data: meters, isPending: isMeterLoading } = useActiveMeters();
  const { data: safetyList, isPending: isSafetyListLoading } = useActiveSafetyList();
  const { data: types, isPending: isTypesLoading } = useActiveTypes();

  const { setMeterFilter, meterFilter, typeFilter, setTypeFilter, setStatusFilter, statusFilter, safetyFilter, setSafetyFilter } =
    useLocation();

  const handleClearStatus = () => setStatusFilter('');
  const handleClearType = () => setTypeFilter('');
  const handleClearSafety = () => setSafetyFilter('');
  const handleClearMeter = () => setMeterFilter('');

  return (
    <Box component={'form'} width={'100%'}>
      <Grid container spacing={1}>
        <Grid size={3}>
          <Show>
            <Show.When isTrue={isSafetyListLoading}>
              <FormFieldSkeleton />
            </Show.When>
            <Show.Else>
              <FormControl fullWidth>
                <InputLabel id="safety-select-label">Safety</InputLabel>
                <Select
                  labelId="safety-select-label"
                  id="safety-select"
                  value={safetyFilter}
                  label="Safety"
                  onChange={(e) => setSafetyFilter(e.target.value)}
                  MenuProps={{
                    PaperProps: {
                      style: {
                        maxHeight: 200, // Set max height for dropdown
                        overflowY: 'auto' // Enable scrolling
                      }
                    }
                  }}
                >
                  {safetyList?.map((item) => (
                    <MenuItem key={item._id} value={item._id}>
                      {item.name}
                    </MenuItem>
                  ))}
                </Select>
                <IconButton
                  onClick={handleClearSafety}
                  size="small"
                  sx={{
                    position: 'absolute',
                    right: 25,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    visibility: safetyFilter === '' ? 'hidden' : 'visible'
                  }}
                >
                  <IconX fontSize="small" />
                </IconButton>
              </FormControl>
            </Show.Else>
          </Show>
        </Grid>
        <Grid size={3}>
          <Show>
            <Show.When isTrue={isTypesLoading}>
              <FormFieldSkeleton />
            </Show.When>
            <Show.Else>
              <FormControl fullWidth>
                <InputLabel id="type-select-label">Type</InputLabel>
                <Select
                  labelId="type-select-label"
                  id="type-select"
                  value={typeFilter}
                  label="Type"
                  onChange={(e) => setTypeFilter(e.target.value)}
                  MenuProps={{
                    PaperProps: {
                      style: {
                        maxHeight: 200, // Set max height for dropdown
                        overflowY: 'auto' // Enable scrolling
                      }
                    }
                  }}
                >
                  {types?.map((item) => (
                    <MenuItem key={item._id} value={item._id}>
                      {item.name}
                    </MenuItem>
                  ))}
                </Select>
                <IconButton
                  onClick={handleClearType}
                  size="small"
                  sx={{
                    position: 'absolute',
                    right: 75, // Adjust as needed
                    top: '50%',
                    transform: 'translateY(-50%)',
                    visibility: typeFilter === '' ? 'hidden' : 'visible'
                  }}
                  aria-label="Clear type filter"
                >
                  <IconX fontSize="small" />
                </IconButton>
              </FormControl>
            </Show.Else>
          </Show>
        </Grid>
        <Grid size={3}>
          <Show>
            <Show.When isTrue={isMeterLoading}>
              <FormFieldSkeleton />
            </Show.When>
            <Show.Else>
              <FormControl fullWidth>
                <InputLabel id="meter-select-label">Meter</InputLabel>
                <Select
                  labelId="meter-select-label"
                  id="meter-select"
                  value={meterFilter}
                  label="Meter"
                  onChange={(e) => setMeterFilter(e.target.value)}
                  MenuProps={{
                    PaperProps: {
                      style: {
                        maxHeight: 200, // Set max height for dropdown
                        overflowY: 'auto' // Enable scrolling
                      }
                    }
                  }}
                >
                  {meters?.map((item) => (
                    <MenuItem key={item._id} value={item._id}>
                      {item.name}
                    </MenuItem>
                  ))}
                </Select>
                <IconButton
                  onClick={handleClearMeter}
                  size="small"
                  sx={{
                    position: 'absolute',
                    right: 25, // Adjust as needed
                    top: '50%',
                    transform: 'translateY(-50%)',
                    visibility: meterFilter === '' ? 'hidden' : 'visible'
                  }}
                  aria-label="Clear meter filter"
                >
                  <IconX fontSize="small" />
                </IconButton>
              </FormControl>
            </Show.Else>
          </Show>
        </Grid>
        <Grid size={3}>
          <FormControl fullWidth>
            <InputLabel id="status-select-label">Status</InputLabel>
            <Select
              labelId="status-select-label"
              id="status-select"
              value={statusFilter}
              label="Status"
              onChange={(e) => setStatusFilter(e.target.value)}
              MenuProps={{
                PaperProps: {
                  style: {
                    maxHeight: 200, // Set max height for dropdown
                    overflowY: 'auto' // Enable scrolling
                  }
                }
              }}
            >
              <MenuItem value={'active'}>Active</MenuItem>
              <MenuItem value={'inActive'}>In-Active</MenuItem>
            </Select>
            <IconButton
              onClick={handleClearStatus}
              size="small"
              sx={{
                position: 'absolute',
                right: 100, // Adjust as needed
                top: '50%',
                transform: 'translateY(-50%)',
                visibility: statusFilter === '' ? 'hidden' : 'visible'
              }}
              aria-label="Clear status filter"
            >
              <IconX fontSize="small" />
            </IconButton>
          </FormControl>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Filters;
