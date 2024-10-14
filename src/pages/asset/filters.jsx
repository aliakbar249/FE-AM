import React from 'react';

// @mui
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

// @project
import useActiveMeters from 'hooks/data-hooks/useMeter';
import useActiveSafetyList from 'hooks/data-hooks/useSafety';
import useActiveTypes from 'hooks/data-hooks/useType';
import Autocomplete from 'components/mui/autocomplete';
import useActiveLocations from 'hooks/data-hooks/useLocation';
import { useAssets } from './context';
import MultiSelectWithLevels from 'components/mui/deep-multi-select';

// @icons
import { status, safety, types, meter, location } from 'layouts/navigation';

const statuses = ['active', 'inActive'];

const Filters = () => {
  const { data: metersList, isPending: isMeterLoading } = useActiveMeters();
  const { data: safetyList, isPending: isSafetyListLoading } = useActiveSafetyList();
  const { data: typesList, isPending: isTypesLoading } = useActiveTypes();
  const { data: locationsList, isPending: isLocationLoading } = useActiveLocations();

  const {
    setMeterFilter,
    meterFilter,
    typeFilter,
    setTypeFilter,
    setStatusFilter,
    statusFilter,
    safetyFilter,
    setSafetyFilter,
    locationFilter,
    setLocationFilter
  } = useAssets();

  const StatusIcon = status.icon;
  const SafetyIcon = safety.icon;
  const TypeIcon = types.icon;
  const MeterIcon = meter.icon;
  const LocationIcon = location.icon;

  return (
    <Box component={'form'} width={'100%'}>
      <Stack direction={'row'} spacing={1}>
        <MultiSelectWithLevels
          buttonProps={{
            children: 'Location',
            startIcon: <LocationIcon />,
            endIcon: locationFilter.length > 0 && <Chip label={locationFilter.length} size="small" color="primary" />
          }}
          loading={isLocationLoading}
          autoCompleteProps={{
            options: locationsList,
            value: locationFilter,
            onChange: (event, newValue) => {
              setLocationFilter(newValue);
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
        <Autocomplete
          buttonProps={{
            children: 'Type',
            startIcon: <TypeIcon />,
            endIcon: typeFilter.length > 0 && <Chip label={typeFilter.length} size="small" color="primary" />
          }}
          minWidth={'400px'}
          autoCompleteProps={{
            multiple: true,
            options: typesList,
            getOptionLabel: (option) => option.name,
            value: typeFilter,
            loading: isTypesLoading,
            onChange: (event, newValue) => {
              setTypeFilter(newValue);
            }
          }}
        />
        <Box visibility={'hidden'} sx={{ pointerEvents: 'none' }}>
          <Autocomplete
            buttonProps={{
              children: 'Safety',
              startIcon: <SafetyIcon />,
              endIcon: safetyFilter.length > 0 && <Chip label={safetyFilter.length} size="small" color="primary" />
            }}
            minWidth={'400px'}
            autoCompleteProps={{
              multiple: true,
              options: safetyList,
              getOptionLabel: (option) => option.name,
              value: safetyFilter,
              loading: isSafetyListLoading,
              onChange: (event, newValue) => {
                setSafetyFilter(newValue);
              }
            }}
          />
        </Box>
        <Box visibility={'hidden'} sx={{ pointerEvents: 'none' }}>
          <Autocomplete
            buttonProps={{
              children: 'Meter',
              startIcon: <MeterIcon />,
              endIcon: meterFilter.length > 0 && <Chip label={meterFilter.length} size="small" color="primary" />
            }}
            minWidth={'400px'}
            autoCompleteProps={{
              multiple: true,
              options: metersList,
              getOptionLabel: (option) => option.name,
              value: meterFilter,
              loading: isMeterLoading,
              onChange: (event, newValue) => {
                setMeterFilter(newValue);
              }
            }}
          />
        </Box>
      </Stack>
      {/* <Grid container spacing={1}>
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
                  {typesList?.map((item) => (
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
                  {metersList?.map((item) => (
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
      </Grid> */}
    </Box>
  );
};

export default Filters;
