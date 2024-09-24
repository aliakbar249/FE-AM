import React from 'react';

// @mui
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';

// @project
import { StyledHeader } from '../styles';
import GlobalSearch from './global-search';
import Notifications from './notifications';
import LanguageSelector from './language-selector';
import ProfileMenu from './profile-menu';

// @icons
import { IconMenu2 } from '@tabler/icons-react';

const Header = () => {
  return (
    <StyledHeader>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'} pr={2}>
        <Stack direction={'row'} alignItems={'center'}>
          <IconButton color='secondary'>
            <IconMenu2 />
          </IconButton>
          <GlobalSearch />
        </Stack>
        <Stack direction={'row'} alignItems={'center'}>
          <Notifications />
          <LanguageSelector />
          <ProfileMenu />
        </Stack>
      </Stack>
    </StyledHeader>
  );
};

export default Header;
