import React, { useEffect, useMemo, useState } from 'react';
import Grid from '@mui/material/Grid2';
import { Heading, SubHeading } from 'components/heading';
import WorkOrder from './work-orders';
import OverviewWorkOrder from './overview-work-order';
import PMScheduleToday from './pm-schedule';
import DowntimeLA from './downtime-la';
import InventoryIssuanceReq from './inventory-issuance-req';
import TechnicianAssigned from './technician-assigned';
import { Box } from '@mui/material';
// import { useWorkOrder } from './context';
import WorkOrderProvider from './context';
import PMProvider from "../preventive-maintenance/context"

// API
import { getWorkOrders } from 'services/work-order';
import { getPreventiveMaintenances } from 'services/pm';
import { getAssets } from 'services/assets';
import { getSuppliers } from 'services/supplier';
import PMScheduleTodayU from './ChangesMadeByDani/cards/pm-schedule';
import OverviewWorkOrders from './ChangesMadeByDani/cards/overview-work-orders';
import AssetInfo from './ChangesMadeByDani/cards/asset-info';
// import JobPlan from './ChangesMadeByDani/cards/job-plan';
import DonutChart from './ChangesMadeByDani/donut';
import DashboardCards from './ChangesMadeByDani/cards';
import WorkOrderChart from './charts/WorkOrder';
import AssetDownTimeChartWrapper from './charts/AssetDownTime';
import PieChartOne from './charts/PieChartOne';
import PieChartTwo from './charts/PieChartTwo';
import AssetGeoMap from './charts/AssetGeoMap';
import RadarChartK from './charts/RadarChartK';
import LineBar from './charts/LineBar';
import ScatterChartK from './charts/ScatterChartK';
import VerticalComposedChartK from './charts/VerticalComposedChartK';

const Dashboard = () => {
  // const [workOrders, setWorkOrders] = useState([]);
  // const [pmOrders, setPmOrders] = useState([]);
  // const [assets, setAssets] = useState([]);
  // const [suppliers, setSuppliers] = useState([]);
  // const [loading, setLoading] = useState(true);

  // const {
  //   workOrdersData,
  //   pmData,
  //   isLoading,
  //   error,
  // } = useWorkOrder();

  // console.log("work orrderssss",workOrdersData)

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const [workOrdersData, pmOrdersData, AssetsData, suppliersData] = await Promise.all([getWorkOrders(), getPreventiveMaintenances(), getAssets(), getSuppliers()]);
  //       setWorkOrders(workOrdersData);
  //       setPmOrders(pmOrdersData);
  //       setAssets(AssetsData);
  //       setSuppliers(suppliersData);
  //     } catch (error) {
  //       console.error('Error fetching data:', error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchData();
  // }, []);

  //   // ✅ useMemo to cache processed data (optional but useful)
  //   const processedData = useMemo(() => {
  //     return {
  //       totalWorkOrders: workOrders,
  //       totalPMs: pmOrders,
  //       assetCount: assets,
  //       supplierCount: suppliers.length
  //     };
  //   }, [workOrders, pmOrders, assets, suppliers]);

  return (
    <Box
      sx={
        {
          // transition: 'margin-left 3s ease-in-out',
        }
      }
    >
      {/* <Heading>Welcome Back!</Heading>
      <SubHeading mt={4}>Overview</SubHeading> */}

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
          <PMProvider>

          <ScatterChartK />
          </PMProvider>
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

        {/* <Grid item xs={12} sm={6} md={3}>
        <OverviewWorkOrders />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
        <PMScheduleTodayU />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
        <AssetInfo />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
        <JobPlan />
        </Grid> */}

        {/* <Grid size={4}>
          <WorkOrder workOrders={workOrders} pmOrders={pmOrders} loading={loading}/>
        </Grid>
        <Grid size={4}>
          <OverviewWorkOrder />
        </Grid>
        <Grid size={4}>
          <PMScheduleToday />
        </Grid> */}

        {/* <Grid size={5}>
          <DowntimeLA />
        </Grid>
        <Grid size={7}>
          <InventoryIssuanceReq />
        </Grid>
        <Grid size={12}>
          <TechnicianAssigned workOrders={workOrders} />
        </Grid> */}
      </Grid>
    </Box>
  );
};

export default Dashboard;
