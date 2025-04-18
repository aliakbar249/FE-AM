import React from 'react';
import { Box } from '@mui/material';
import OverviewWorkOrders from './overview-work-orders';
import PMScheduleTodayU from './pm-schedule';
import AssetInfo from './asset-info';
import JobPlan from './job-plan';


const DashboardCards = ({ workOrders, pmOrders, assets, suppliers, loading }) => {

    // const navigate = useNavigate();
  

  // const totalCreated = workOrders.length;
  // const totalCompleted = workOrders.filter((order) => order.status === 'completed').length;
  // const totalPending = workOrders.filter((order) => order.status === 'pending').length;
  // const totalpmOrders = pmOrders.length;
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
      <OverviewWorkOrders workOrders={workOrders} loading={loading}   />
      <PMScheduleTodayU pmOrders={pmOrders} loading={loading} />
      <AssetInfo assets={assets} loading={loading} />
      <JobPlan suppliers={suppliers} loading={loading} />
    </Box>
  );
};

export default DashboardCards;
