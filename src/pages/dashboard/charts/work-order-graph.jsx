import React, { useState, useEffect } from 'react';
import ChartOne from '../workOrderChart/ChartOne';

// API
import { getWorkOrders } from 'services/work-order';
import { getPreventiveMaintenances } from 'services/pm';

const WorkOrderChart = () => {
  const [workOrders, setWorkOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [workOrdersData, pmOrdersData] = await Promise.all([getWorkOrders(), getPreventiveMaintenances()]);
        setWorkOrders(workOrdersData);
        setPmOrders(pmOrdersData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <ChartOne workOrders={workOrders} loading={loading} selectedDate={null} viewMode={null} />
    </>
  );
};

export default WorkOrderChart;
