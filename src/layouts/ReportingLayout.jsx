import React from 'react';
import { Outlet } from 'react-router-dom';

const ReportingLayout = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Reporting</h1>
      <Outlet />
    </div>
  );
};

export default ReportingLayout;
