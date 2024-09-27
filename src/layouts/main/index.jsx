import React from 'react';
import { Outlet } from 'react-router-dom';

// @project
import Sidebar from './sidebar';
import { DashboardContainer, MainDasboardArea, StyledMainLayout } from './styles';
import Header from './header';
import { LayoutProvider } from './context';

const MainLayout = () => {
  return (
    <LayoutProvider>
      <StyledMainLayout>
        <Sidebar />
        <DashboardContainer>
          <Header />
          <MainDasboardArea>
            <Outlet />
          </MainDasboardArea>
        </DashboardContainer>
      </StyledMainLayout>
    </LayoutProvider>
  );
};

export default MainLayout;
