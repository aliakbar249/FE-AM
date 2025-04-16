import React, { useState, useEffect } from 'react';
import ChartOne from '../workOrderChart/ChartOne';
import ChartTwo from '../workOrderChart/ChartTwo';
import { Box, Card, CircularProgress } from '@mui/material';

// API
import { getWorkOrders } from 'services/work-order';
import { getPreventiveMaintenances } from 'services/pm';
import TechnicianAssigned from '../technician-assigned';

const WorkOrderChart = () => {
  const [workOrders, setWorkOrders] = useState([]);
  const [pmOrders, setPmOrders] = useState([]);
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
        {/* <Card sx={cardStyles}>
          <ChartTwo workOrders={workOrders} pmOrders={pmOrders} selectedDate={null} viewMode={null} />
        </Card> */}

          </>
        )}
      </div>

    </>
  );
};

const cardStyles = {
  flex: 1,
  // minWidth: 500,
  boxShadow: 3,
  borderRadius: '10px'
};

export default WorkOrderChart;
