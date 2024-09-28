import React from 'react';

// @mui
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';

// @project
import { StyledHeader } from '../styles';
import GlobalSearch from './global-search';
import Notifications from './notification-section';
import LanguageSelector from './language-selector';
import ProfileMenu from './profile-menu';
import { useLayout } from '../context';
import ThemeSwitcher from './theme-switcher';

// @icons
import { IconMenu2 } from '@tabler/icons-react';
import { useScrollTrigger } from '@mui/material';

const Header = () => {
  const { toggleNav } = useLayout();

  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 10
  });

  return (
    <StyledHeader sx={{ boxShadow: trigger ? 'rgba(100, 100, 111, 0.2) 16px 20px 29px' : 0, position: 'sticky', top: 0, zIndex: 1000 }}>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'} pl={{ xs: 2, md: 0 }} pr={2}>
        <Stack direction={'row'} alignItems={'center'}>
          <IconButton color="secondary" onClick={toggleNav} sx={{ display: { xs: 'flex', md: 'none' } }}>
            <IconMenu2 />
          </IconButton>
          <GlobalSearch />
        </Stack>
        <Stack direction={'row'} alignItems={'center'}>
          <Notifications settings={{ direction: 'ltr' }} />
          <LanguageSelector />
          <ThemeSwitcher />
          <ProfileMenu />
        </Stack>
      </Stack>
    </StyledHeader>
  );
};

export default Header;
