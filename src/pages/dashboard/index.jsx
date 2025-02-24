import React, { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid2';
import { Heading, SubHeading } from 'components/heading';
import WorkOrder from './work-orders';
import OverviewWorkOrder from './overview-work-order';
import PMScheduleToday from './pm-schedule';
import DowntimeLA from './downtime-la';
import InventoryIssuanceReq from './inventory-issuance-req';
import TechnicianAssigned from './technician-assigned';

// API
import { getWorkOrders } from 'services/work-order';
import { getPreventiveMaintenances } from 'services/pm';

const Dashboard = () => {
  const [workOrders, setWorkOrders] = useState([]);
  const [pmOrders, setPmOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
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
    <div>
      <Heading>Welcome Back!</Heading>
      <SubHeading mt={4}>Overview</SubHeading>
      <Grid container width={'100%'} mt={2} spacing={2} alignItems={'stretch'}>
        <Grid size={4}>
          <WorkOrder workOrders={workOrders} pmOrders={pmOrders} loading={loading} />
        </Grid>
        <Grid size={4}>
          <OverviewWorkOrder />
        </Grid>
        <Grid size={4}>
          <PMScheduleToday />
        </Grid>
        <Grid size={5}>
          <DowntimeLA />
        </Grid>
        <Grid size={7}>
          <InventoryIssuanceReq />
        </Grid>
        <Grid size={12}>
          <TechnicianAssigned workOrders={workOrders} />
        </Grid>
      </Grid>
    </div>
  );
};

export default Dashboard;
