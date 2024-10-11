import React from 'react';

// @mui
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

// @project
import { useTypes } from './context';
import Autocomplete from 'components/mui/autocomplete';

// Icons
import { IconPresentation } from '@tabler/icons-react';
import { status } from 'layouts/navigation';

const entities = ['location', 'asset', 'inventory'];
const statuses = ['active', 'inActive'];

const Tabs = () => {
  const { entityFilter, setEntityFilter, statusFilter, setStatusFilter } = useTypes();
  const StatusIcon = status.icon;

  return (
    <Box component={'form'} width={'100%'}>
      <Stack direction={'row'} spacing={1}>
        <Autocomplete
          buttonProps={{
            children: 'Entity',
            startIcon: <IconPresentation />,
            endIcon: entityFilter.length > 0 && <Chip label={entityFilter.length} size="small" color="primary" />
          }}
          minWidth={'400px'}
          autoCompleteProps={{
            multiple: true,
            options: entities,
            value: entityFilter,
            onChange: (event, newValue) => {
              setEntityFilter(newValue);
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
      </Stack>
      {/* <Grid container spacing={1}>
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
                <MenuItem key={index} value={option} sx={{ textTransform: 'capitalize' }}>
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
                visibility: entityFilter === '' ? 'hidden' : 'visible'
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
      </Grid> */}
    </Box>
  );
};

export default Tabs;
