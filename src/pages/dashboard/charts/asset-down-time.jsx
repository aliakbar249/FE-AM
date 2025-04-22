import React from 'react';
import WorkOrderProvider, { useWorkOrder } from '../context';
import ChartOne from '../assetDownTimeChart/ChartOne';

const AssetDownTimeChart = () => {
  const { workOrdersData, isLoading } = useWorkOrder();

  return (
    <div>
      <ChartOne workOrders={workOrdersData} loading={isLoading} selectedDate={null} viewMode={null} />
    </div>
  );
};

const AssetDownTimeChartWrapper = () => (
  <WorkOrderProvider>
    <AssetDownTimeChart />
  </WorkOrderProvider>
);

export default AssetDownTimeChartWrapper;
