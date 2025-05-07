import React from 'react';
import { useSelector } from 'react-redux';
import ChartOne from '../assetDownTimeChart/ChartOne';
import { selectWorkOrders } from '../../../features/workOrders/workOrdersSlice';

const AssetDownTimeChart = ({ isLoading }) => {
  const workOrdersData = useSelector(selectWorkOrders);
  const loading = useSelector((state) => state.workOrders.isPending) || isLoading;

  return (
    <div>
      <ChartOne workOrders={workOrdersData} loading={loading} selectedDate={null} viewMode={null} />
    </div>
  );
};

const AssetDownTimeChartWrapper = (props) => <AssetDownTimeChart {...props} />;

export default AssetDownTimeChartWrapper;
