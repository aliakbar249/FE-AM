import React from 'react';
import { Outlet } from 'react-router-dom';

// @project
import Sidebar from './sidebar';
import Dashboard from './dashboard';
import { DashboardContainer, StyledMainLayout } from './styles';
import Header from './header';
import { LayoutProvider } from './context';
import ScrollToTop from 'layouts/scroll-to-top';

const MainLayout = () => {
  return (
    <LayoutProvider>
      <StyledMainLayout>
        <Sidebar />
        <DashboardContainer>
          <Header />
          <Dashboard>
            <Outlet />
          </Dashboard>
        </DashboardContainer>
      </StyledMainLayout>
      <ScrollToTop />
    </LayoutProvider>
  );
};

export default MainLayout;
