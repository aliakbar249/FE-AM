import React from 'react';

// @project
import Sidebar from './sidebar';
import Dashboard from './dashboard';
import { DashboardContainer, StyledMainLayout } from './styles';
import Header from './header';
import { LayoutProvider } from './context';

const MainLayout = ({ children }) => {
  return (
    <LayoutProvider>
      <StyledMainLayout>
        <Sidebar />
        <DashboardContainer>
          <Header />
          <Dashboard>{children}</Dashboard>
        </DashboardContainer>
      </StyledMainLayout>
    </LayoutProvider>
  );
};

export default MainLayout;
