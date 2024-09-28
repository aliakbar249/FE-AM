import React from 'react';

// @mui
import Button from '@mui/material/Button';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';

// @mui
import { IconWorld, IconFilter, IconMapPin, IconCalendarDue } from '@tabler/icons-react';
import { IconChartBar, IconBookmark, IconRestore } from '@tabler/icons-react';

const Tabs = () => {
  const [age, setAge] = React.useState('');

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  const buttonOptions = [
    { label: 'Filter', icon: <IconFilter /> },
    { label: 'Everyone', icon: <IconWorld /> },
    { label: 'Anywhere', icon: <IconMapPin /> },
    { label: 'Any Day', icon: <IconCalendarDue /> },
    { label: 'Open, On Hold, In Progress', icon: null },
    { label: 'Any Priority', icon: <IconChartBar /> },
    { label: 'Bookmarked', icon: <IconBookmark /> },
    { label: 'Reset', icon: <IconRestore />, sx: { color: 'error.main' } }
  ];

  return (
    <Box component={'form'} width={'100%'}>
      <Grid container spacing={1}>
        <Grid size={4}>
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">Age</InputLabel>
            <Select labelId="demo-simple-select-label" id="demo-simple-select" value={age} label="Age" onChange={handleChange}>
              {buttonOptions.map((option, index) => (
                <MenuItem key={index} value={option.label}>
                  {option.icon && <span style={{ marginRight: 8 }}>{option.icon}</span>}
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">Age</InputLabel>
            <Select labelId="demo-simple-select-label" id="demo-simple-select" value={age} label="Age" onChange={handleChange}>
              {buttonOptions.map((option, index) => (
                <MenuItem key={index} value={option.label}>
                  {option.icon && <span style={{ marginRight: 8 }}>{option.icon}</span>}
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">Age</InputLabel>
            <Select labelId="demo-simple-select-label" id="demo-simple-select" value={age} label="Age" onChange={handleChange}>
              {buttonOptions.map((option, index) => (
                <MenuItem key={index} value={option.label}>
                  {option.icon && <span style={{ marginRight: 8 }}>{option.icon}</span>}
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid size={12}>
          <Stack direction={'row'} alignItems={'center'} justifyContent={'flex-end'} gap={1}>
            <Button variant="outlined" startIcon={<IconRestore />}>
              Reset
            </Button>
            <Button variant="contained" startIcon={<IconFilter />}>
              Filter
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Tabs;
