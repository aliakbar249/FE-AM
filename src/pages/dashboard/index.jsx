import React from 'react';
import Grid from '@mui/material/Grid2';
import { Box } from '@mui/material';

// API
import WorkOrderProvider from './context';
// import PMProvider from '../preventive-maintenance/context';
import DashboardCards from './cards';
import WorkOrderChart from './charts/work-order-graph';
import AssetDownTimeChartWrapper from './charts/asset-down-time';
import PieChartOne from './charts/work-order-status';
import PieChartTwo from './charts/assets-status';
import AssetGeoMap from './charts/map';
import RadarChartK from './charts/supplier-scores';
import LineBar from './charts/line-bar';
import ScatterChartK from './charts/pm-status';
import VerticalComposedChartK from './charts/location-type';

const Dashboard = () => {
  return (
    <Box>
      <Grid container width={'100%'} mt={2} mb={2} spacing={2} alignItems={'stretch'}>
        <Box sx={{ width: '100%' }}>
          <WorkOrderProvider>
            <DashboardCards />
          </WorkOrderProvider>
        </Box>

        <Grid size={4.7}>
          <WorkOrderProvider>
            <PieChartOne />
          </WorkOrderProvider>
        </Grid>

        <Grid size={7.3}>
          <AssetGeoMap />
        </Grid>

        <Grid size={4}>
          <AssetDownTimeChartWrapper />
        </Grid>

        <Grid size={4}>
          <WorkOrderChart />
        </Grid>

        <Grid size={4}>
          {/* <PMProvider> */}
            <ScatterChartK />
          {/* </PMProvider> */}
        </Grid>

        <Grid size={7.3}>
          <VerticalComposedChartK />
        </Grid>

        <Grid size={4.7}>
          <PieChartTwo />
        </Grid>

        <Grid size={4.7}>
          <RadarChartK />
        </Grid>

        <Grid size={7.3}>
          <LineBar />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
