import React from 'react';

// @mui
import Grid from '@mui/material/Grid2';

// @project
import { Heading, SubHeading } from 'components/heading';
import WorkOrder from './work-orders';
import OverviewWorkOrder from './overview-work-order';
import PMScheduleToday from './pm-schedule';
import DowntimeLA from './downtime-la';
import InventoryIssuanceReq from './inventory-issuance-req';
import TechnicianAssigned from './technician-assigned';

const Dashboard = () => {
  return (
    <div>
      <Heading>Welcome Back!</Heading>
      <SubHeading mt={4}>Overview</SubHeading>
      <Grid container width={'100%'} mt={2} spacing={2} alignItems={'stretch'}>
        <Grid size={4}>
          <WorkOrder />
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
          <TechnicianAssigned />
        </Grid>
      </Grid>
    </div>
  );
};

export default Dashboard;
