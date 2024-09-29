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
import Show from 'components/utils/show';

// @project
import { useUnit } from './context';

// @icons
import { IconX } from '@tabler/icons-react';

const Filter = () => {
  const { codeFilter, setCodeFilter, statusFilter, setStatusFilter, isPending, rawData } = useUnit();

  const handleClearEntity = () => setCodeFilter('');
  const handleClearStatus = () => setStatusFilter('');

  return (
    <Box component={'form'} width={'100%'}>
      <Grid container spacing={1}>
        <Grid size={6}>
          <Show>
            <Show.When isTrue={isPending}>
              <Skeleton variant="rectangular" animation="wave" height={50} sx={{ borderRadius: 1 }} />
            </Show.When>
            <Show.Else>
              <FormControl fullWidth>
                <InputLabel id="entity-select-label">Code</InputLabel>
                <Select
                  labelId="code-select-label"
                  id="code-select"
                  value={codeFilter}
                  label="Code"
                  onChange={(e) => setCodeFilter(e.target.value)}
                >
                  {rawData.map((option) => (
                    <MenuItem key={option._id} value={option.code}>
                      {option.code}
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
                    visibility: codeFilter === '' ? 'hidden' : 'visible'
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
