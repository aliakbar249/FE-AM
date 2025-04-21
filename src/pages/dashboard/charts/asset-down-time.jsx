import React from 'react';
import WorkOrderProvider, { useWorkOrder } from '../context';
import { Box, CircularProgress } from '@mui/material';
import ChartOne from '../assetDownTimeChart/ChartOne';

const AssetDownTimeChart = () => {
  const { workOrdersData, isLoading } = useWorkOrder();

  return (
    <div>
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
          <CircularProgress sx={{ color: '#1968B2' }} />
        </Box>
      ) : (
        <>
          <ChartOne workOrders={workOrdersData} selectedDate={null} viewMode={null} />
        </>
      )}
    </div>
  );
};

const AssetDownTimeChartWrapper = () => (
  <WorkOrderProvider>
    <AssetDownTimeChart />
  </WorkOrderProvider>
);

export default AssetDownTimeChartWrapper;
