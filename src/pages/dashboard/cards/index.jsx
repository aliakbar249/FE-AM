import React from 'react';
import { Box } from '@mui/material';
import OverviewWorkOrders from './work-order';
import PMScheduleTodayU from './pm';
import AssetInfo from './asset';
import Suppliers_Card from './suppliers';
import { useWorkOrder } from '../context';

const DashboardCards = () => {
  const { workOrdersData, pmData, isLoading, error, assets, suppliers } = useWorkOrder();

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: 2,
        width: '100%',
        mt: 2
      }}
    >
      <OverviewWorkOrders workOrders={workOrdersData} loading={isLoading} />
      <PMScheduleTodayU pmOrders={pmData} loading={isLoading} />
      <AssetInfo assets={assets} loading={isLoading} />
      <Suppliers_Card suppliers={suppliers} loading={isLoading} />
    </Box>
  );
};

export default DashboardCards;
