import React from 'react';
import { Box } from '@mui/material';
import OverviewWorkOrders from './overview-work-orders';
import PMScheduleTodayU from './pm-schedule';
import AssetInfo from './asset-info';
import JobPlan from './job-plan';


const DashboardCards = () => {
  return (
    <Box
      sx={{
        display: 'grid',
        // Use auto-fit with a defined min width per card, so when more space is available all items sit in one row
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: 2,
        width: '100%',
        mt: 2,
      }}
    >
      <OverviewWorkOrders />
      <PMScheduleTodayU />
      <AssetInfo />
      <JobPlan />
    </Box>
  );
};

export default DashboardCards;
