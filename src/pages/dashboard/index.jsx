import React, { useEffect, useMemo, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Grid from '@mui/material/Grid2';
import { Box } from '@mui/material';

import { fetchWorkOrders, selectWorkOrders } from '../../features/workOrders/workOrdersSlice';
import {
  fetchPreventiveMaintenance,
  selectPreventiveMaintenanceData,
  selectPreventiveMaintenanceLoading
} from '../../features/preventive-maintenance/preventiveMaintenanceSlice';
import { fetchAssets, selectAssetData } from '../../features/asset/assetSlice';
import { fetchSuppliers, selectSupplierData } from '../../features/supplier/supplierSlice';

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
import MtbfTrendChart from './charts/mtbf-trend';
import TopFailureCausesChart from './charts/top-failure-causes';
import CostPerFailureTypeChart from './charts/cost-per-failure';

const DataFetcher = () => {
  const dispatch = useDispatch();
  const workOrders = useSelector(selectWorkOrders);
  const pmData = useSelector(selectPreventiveMaintenanceData);
  const assets = useSelector(selectAssetData);
  const suppliers = useSelector(selectSupplierData);
  const isWorkOrdersLoading = useSelector((state) => state.workOrders.isPending);
  const isPmLoading = useSelector(selectPreventiveMaintenanceLoading);
  const isAssetLoading = useSelector((state) => state.asset.loading);
  const isSupplierLoading = useSelector((state) => state.supplier.loading);

  const memoizedData = useMemo(
    () => ({
      workOrders,
      pmData,
      assets,
      suppliers,
      isLoading: isWorkOrdersLoading || isPmLoading || isAssetLoading || isSupplierLoading
    }),
    [workOrders, pmData, assets, suppliers, isWorkOrdersLoading, isPmLoading, isAssetLoading, isSupplierLoading]
  );

  const fetchData = useCallback(() => {
    if (!workOrders || workOrders.length === 0) {
      dispatch(fetchWorkOrders());
    }
    if (!pmData || pmData.length === 0) {
      dispatch(fetchPreventiveMaintenance());
    }
    if (!assets || assets.length === 0) {
      dispatch(fetchAssets());
    }
    if (!suppliers || suppliers.length === 0) {
      dispatch(fetchSuppliers());
    }
  }, [dispatch, workOrders, pmData, assets, suppliers]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return memoizedData;
};

const Dashboard = () => {
  const data = DataFetcher();

  return (
    <Box>
      <Grid container width={'100%'} mt={2} mb={2} spacing={2} alignItems={'stretch'}>
        <Box sx={{ width: '100%' }}>
          <DashboardCards isLoading={data.isLoading} />
        </Box>

        <Grid size={4.7}>
          <PieChartOne isLoading={data.isLoading} />
        </Grid>

        <Grid size={7.3}>
          <AssetGeoMap isLoading={data.isLoading} />
        </Grid>

        <Grid size={4}>
          <AssetDownTimeChartWrapper isLoading={data.isLoading} />
        </Grid>

        <Grid size={4}>
          <WorkOrderChart isLoading={data.isLoading} />
        </Grid>

        <Grid size={4}>
          <ScatterChartK isLoading={data.isLoading} />
        </Grid>

        <Grid size={4}>
          <CostPerFailureTypeChart isLoading={data.isLoading} />
        </Grid>

        <Grid size={4}>
          <MtbfTrendChart isLoading={data.isLoading} />
        </Grid>

        <Grid size={4}>
          <TopFailureCausesChart isLoading={data.isLoading} />
        </Grid>

        <Grid size={7.3}>
          <VerticalComposedChartK isLoading={data.isLoading} />
        </Grid>

        <Grid size={4.7}>
          <PieChartTwo isLoading={data.isLoading} />
        </Grid>

        <Grid size={4.7}>
          <RadarChartK isLoading={data.isLoading} />
        </Grid>

        <Grid size={7.3}>
          <LineBar isLoading={data.isLoading} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
