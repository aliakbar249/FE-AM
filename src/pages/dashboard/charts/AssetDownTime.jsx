import React, { useState } from 'react';
import WorkOrderProvider, { useWorkOrder } from './../context';
import { Box, Card, CircularProgress } from '@mui/material';
import ChartOne from '../assetDownTimeChart/ChartOne';
import ChartTwo from '../assetDownTimeChart/ChartTwo';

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
        {/* <Card sx={cardStyles}>
          <ChartTwo workOrders={workOrdersData} selectedDate={null} viewMode={null} />
        </Card> */}
      </>

      )}
    </div>
  );
};



const cardStyles = {
  flex: 1,
  // ENABLE AGAIN IF IT IS NOT CREATING THE ISSUE
  minWidth: 500,
  boxShadow: 3,
  borderRadius: '10px'
};

const AssetDownTimeChartWrapper = () => (
  <WorkOrderProvider>
    <AssetDownTimeChart />
  </WorkOrderProvider>
);

export default AssetDownTimeChartWrapper;
