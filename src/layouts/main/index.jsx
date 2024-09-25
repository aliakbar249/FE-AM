import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';

// @project
import Sidebar from './sidebar';
import Dashboard from './dashboard';
import { DashboardContainer, StyledMainLayout } from './styles';
import Header from './header';
import { LayoutProvider } from './context';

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
    </LayoutProvider>
  );
};

export default MainLayout;
