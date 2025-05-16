import React from 'react';
import { useSelector } from 'react-redux';
import ChartOne from '../workOrderChart/ChartOne';
import { selectWorkOrders } from '../../../features/workOrders/workOrdersSlice';

const WorkOrderChart = ({ isLoading }) => {
  const workOrders = useSelector(selectWorkOrders);
  const loading = useSelector((state) => state.workOrders.isPending) || isLoading;

  return (
    <>
      <ChartOne workOrders={workOrders} loading={loading} selectedDate={null} viewMode={null} />
    </>
  );
};

export default WorkOrderChart;
