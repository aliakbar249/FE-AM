import React from 'react';
import { Outlet } from 'react-router-dom';

// @mui
import IconButton from '@mui/material/IconButton';

// @project
import Sidebar from './sidebar';
import { DashboardContainer, MainDasboardArea, StyledMainLayout } from './styles';
import Header from './header';
import { LayoutProvider } from './context';
import ScrollToTop from 'layouts/scroll-to-top';

// @icson
import { IconArrowNarrowUp } from '@tabler/icons-react';

const MainLayout = () => {
  return (
    <LayoutProvider>
      <Header />
      <StyledMainLayout>
        <Sidebar />
        <DashboardContainer>
          <MainDasboardArea>
            <Outlet />
          </MainDasboardArea>
        </DashboardContainer>
      </StyledMainLayout>
      <ScrollToTop>
        <IconButton color="primary" sx={{ bgcolor: 'primary.main', color: 'common.white', '&:hover': { bgcolor: 'primary.dark' } }}>
          <IconArrowNarrowUp />
        </IconButton>
      </ScrollToTop>
    </LayoutProvider>
  );
};

export default MainLayout;
