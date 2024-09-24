import React from 'react';

// @project
import Sidebar from './sidebar';
import Dashboard from './dashboard';
import { DashboardContainer, StyledMainLayout } from './styles';
import Header from './header';

const MainLayout = ({ children }) => {
  return (
    <StyledMainLayout>
      <Sidebar />
      <DashboardContainer>
        <Header />
        <Dashboard>{children}</Dashboard>
      </DashboardContainer>
    </StyledMainLayout>
  );
};

export default MainLayout;
