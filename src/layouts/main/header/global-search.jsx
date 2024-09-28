import React, { useState } from 'react';

// @mui
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import { styled } from '@mui/material';
import Drawer from '@mui/material/Drawer';
import Stack from '@mui/material/Stack';

// @icons
import { IconSearch, IconX } from '@tabler/icons-react';

export const StyledSeachField = styled(InputBase)(({ theme }) => ({
  padding: theme.spacing(0.6, 2),
  width: 350,
  gap: theme.spacing(1),
  maxWidth: '100%',
  borderRadius: '99px',
  border: '1px solid',
  borderColor: theme.palette.mode === 'light' ? '#D5D5D5' : theme.palette.action.disabled,
  backgroundColor: theme.palette.mode === 'light' ? '#F5F6FA' : 'transparent',
  '&:focus-within': {
    borderColor: theme.palette.action.active,
  },
}));

const GlobalSearch = ({ value, onChange, ...props }) => {
  const [searchbar, setSearchbar] = useState(false);
  const toggleSearchbar = () => setSearchbar((prev) => !prev);
  return (
    <>
      <StyledSeachField
        placeholder='Search'
        value={value}
        onChange={onChange}
        {...props}
        startAdornment={<IconSearch size={20} />}
        sx={{ display: { xs: 'none', md: 'flex' } }}
      />
      <IconButton sx={{ display: { xs: 'flex', md: 'none' } }} onClick={toggleSearchbar}>
        <IconSearch />
      </IconButton>
      <Drawer anchor='top' open={searchbar} onClose={toggleSearchbar}>
        <Stack direction={'row'} gap={1} p={2} justifyContent={'center'} alignItems={'center'}>
          <StyledSeachField
            placeholder='Search'
            value={value}
            onChange={onChange}
            {...props}
            startAdornment={<IconSearch size={20} />}
            sx={{ display: { xs: 'flex', md: 'none' }, flex: 1 }}
          />
          <IconButton onClick={toggleSearchbar} sx={{ border: '1px solid' }} size='small'>
            <IconX />
          </IconButton>
        </Stack>
      </Drawer>
    </>
  );
};

export default GlobalSearch;
