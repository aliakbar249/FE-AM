import React from 'react';

// @mui
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

// @project
import { useUnit } from './context';
import Autocomplete from 'components/mui/autocomplete';

// @icons
import { status, measurement } from 'layouts/navigation';

const statuses = ['active', 'inActive'];

const Filter = () => {
  const { codeFilter, setCodeFilter, statusFilter, setStatusFilter, isPending, rawData } = useUnit();

  const StatusIcon = status.icon;
  const MeasurementIcon = measurement.icon;
  console.log('rawData=>', rawData);
  return (
    <Stack direction={'row'} spacing={1}>
      <Autocomplete
        buttonProps={{
          children: 'Code',
          startIcon: <MeasurementIcon />,
          endIcon: codeFilter.length > 0 && <Chip label={codeFilter.length} size="small" color="primary" />
        }}
        minWidth={'400px'}
        autoCompleteProps={{
          multiple: true,
          options: rawData,
          getOptionLabel: (option) => option.code,
          loading: isPending,
          value: codeFilter,
          onChange: (event, newValue) => {
            setCodeFilter(newValue);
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
    // <Box component={'form'} width={'100%'}>
    //   <Grid container spacing={1}>
    //     <Grid size={6}>
    //       <Show>
    //         <Show.When isTrue={isPending}>
    //           <Skeleton variant="rectangular" animation="wave" height={50} sx={{ borderRadius: 1 }} />
    //         </Show.When>
    //         <Show.Else>
    //           <FormControl fullWidth>
    //             <InputLabel id="code-select-label">Code</InputLabel>
    //             <Select
    //               labelId="code-select-label"
    //               id="code-select"
    //               value={codeFilter}
    //               label="Code"
    //               onChange={(e) => setCodeFilter(e.target.value)}
    //             >
    //               {rawData.map((option) => (
    //                 <MenuItem key={option._id} value={option.code}>
    //                   {option.code}
    //                 </MenuItem>
    //               ))}
    //             </Select>
    //             <IconButton
    //               onClick={handleClearEntity}
    //               size="small"
    //               sx={{
    //                 position: 'absolute',
    //                 right: 25,
    //                 top: '50%',
    //                 transform: 'translateY(-50%)',
    //                 visibility: codeFilter === '' ? 'hidden' : 'visible'
    //               }}
    //             >
    //               <IconX fontSize="small" />
    //             </IconButton>
    //           </FormControl>
    //         </Show.Else>
    //       </Show>
    //     </Grid>
    //     <Grid size={6}>
    //       <FormControl fullWidth>
    //         <InputLabel id="status-select-label">Status</InputLabel>
    //         <Select
    //           labelId="status-select-label"
    //           id="status-select"
    //           value={statusFilter}
    //           label="Status"
    //           onChange={(e) => setStatusFilter(e.target.value)}
    //         >
    //           <MenuItem value={'active'}>Active</MenuItem>
    //           <MenuItem value={'inActive'}>In-Active</MenuItem>
    //         </Select>
    //         <IconButton
    //           onClick={handleClearStatus}
    //           size="small"
    //           sx={{
    //             position: 'absolute',
    //             right: 25,
    //             top: '50%',
    //             transform: 'translateY(-50%)',
    //             visibility: statusFilter === '' ? 'hidden' : 'visible'
    //           }}
    //         >
    //           <IconX fontSize="small" />
    //         </IconButton>
    //       </FormControl>
    //     </Grid>
    //   </Grid>
    // </Box>
  );
};

export default Filter;
