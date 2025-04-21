import React, { useState, useEffect } from 'react';
import ChartOne from '../workOrderChart/ChartOne';
import { Box, CircularProgress } from '@mui/material';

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
      <div>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
            <CircularProgress sx={{ color: '#1968B2' }} />
          </Box>
        ) : (
          <>
            <ChartOne workOrders={workOrders} selectedDate={null} viewMode={null} />
          </>
        )}
      </div>
    </>
  );
};

export default WorkOrderChart;
