import React from 'react';
import { Box } from '@mui/material';
import { useSelector } from 'react-redux';
import OverviewWorkOrders from './work-order';
import PMScheduleTodayU from './pm';
import AssetInfo from './asset';
import Suppliers_Card from './suppliers';
import { selectWorkOrders } from '../../../features/workOrders/workOrdersSlice';
import {
  selectPreventiveMaintenanceData,
  selectPreventiveMaintenanceLoading
} from '../../../features/preventive-maintenance/preventiveMaintenanceSlice';
import { selectAssetData } from '../../../features/asset/assetSlice';
import { selectSupplierData } from '../../../features/supplier/supplierSlice';

const DashboardCards = () => {
  const workOrdersData = useSelector(selectWorkOrders);
  const pmData = useSelector(selectPreventiveMaintenanceData);
  const assets = useSelector(selectAssetData);
  const suppliers = useSelector(selectSupplierData);

  const workOrdersLoading = useSelector((state) => state.workOrders.isPending);
  const pmLoading = useSelector(selectPreventiveMaintenanceLoading);
  const assetLoading = useSelector((state) => state.asset.loading);
  const supplierLoading = useSelector((state) => state.supplier.loading);

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: 2,
        width: '100%',
        mt: 2
      }}
    >
      <OverviewWorkOrders workOrders={workOrdersData} loading={workOrdersLoading} />
      <PMScheduleTodayU pmOrders={pmData} loading={pmLoading} />
      <AssetInfo assets={assets} loading={assetLoading} />
      <Suppliers_Card suppliers={suppliers} loading={supplierLoading} />
    </Box>
  );
};

export default DashboardCards;
