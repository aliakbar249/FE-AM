import React from 'react';

// @mui
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { useScrollTrigger } from '@mui/material';

// @project
import { StyledHeader } from '../styles';
// import GlobalSearch from './global-search';
// import LanguageSelector from './language-selector';
import ProfileMenu from './profile-menu';
import { useLayout } from '../context';
import ThemeSwitcher from './theme-switcher';
import LogoContainer from '../../../components/logo-container';
import { SIDEBAR_WIDTH } from 'config';
import NotificationDropdown from './notification';
import Logo from '/src/assets/New-logo.png';

// @icons
import { IconMenu2 } from '@tabler/icons-react';

const Header = () => {
  const { toggleNav, isCollapsed } = useLayout();

  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 10
  });

  return (
    <StyledHeader sx={{ boxShadow: trigger ? 'rgba(100, 100, 111, 0.2) 16px 20px 29px' : 0 }}>
      <Stack direction={'row'} alignItems={'center'}>
        <Box minWidth={SIDEBAR_WIDTH} display={{ xs: 'none', md: 'block' }}>
          {/* <LogoContainer sx={{ width: 150, ml: 2, display: 'flex', alignItems: 'center' }} /> */}
        </Box>
        {isCollapsed && (
          <Box
            component="img"
            src={Logo}
            alt="Logo"
            sx={{
              height: '55px',
              maxWidth: '200px',
              width: 'auto',
              display: 'block',
              margin: '0 0 0 auto',
              mt: -0.5,
              opacity: 1,
              transition: 'opacity 0.4s, transform 0.4s, margin 0.4s',
              ml: -17,
            }}
          />
        )}
        <Stack flex={1} direction={'row'} justifyContent={'space-between'} alignItems={'center'} pl={{ xs: 2, md: 0 }} pr={2}>
          <Stack direction={'row'} alignItems={'center'}>
            <IconButton color="secondary" onClick={toggleNav} sx={{ display: { xs: 'flex', md: 'none' } }}>
              <IconMenu2 color='black' />
            </IconButton>
            {/* <GlobalSearch /> */}
          </Stack>
          <Stack direction={'row'} alignItems={'center'}>
            <NotificationDropdown settings={{ direction: 'ltr' }} />
            {/* <LanguageSelector /> */}
            <ThemeSwitcher />
            <ProfileMenu />
          </Stack>
        </Stack>
      </Stack>
    </StyledHeader>
  );
};

export default Header;
