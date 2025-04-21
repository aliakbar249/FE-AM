import React from 'react';
import { Box } from '@mui/material';
import OverviewWorkOrders from './overview-work-orders';
import PMScheduleTodayU from './pm-schedule';
import AssetInfo from './asset-info';
import Suppliers_Card from './suppliers';
import { useWorkOrder } from '../../context';





const DashboardCards = () => {

    const {
      workOrdersData,
      pmData,
      isLoading,
      error,
      assets, 
      suppliers
    } = useWorkOrder();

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
      <OverviewWorkOrders workOrders={workOrdersData} loading={isLoading}   />
      <PMScheduleTodayU pmOrders={pmData} loading={isLoading} />
      <AssetInfo assets={assets} loading={isLoading} />
      <Suppliers_Card suppliers={suppliers} loading={isLoading} />
    </Box>
  );
};

export default DashboardCards;
