import { configureStore } from '@reduxjs/toolkit';
import workOrdersReducer from '../features/workOrders/workOrdersSlice';
import preventiveMaintenanceReducer from '../features/preventive-maintenance/preventiveMaintenanceSlice';
import assetReducer from '../features/asset/assetSlice';
import locationReducer from 'features/locations/locationsSlice';
import meterReducer from 'features/meter/meterSlice';
import safetyReducer from 'features/safety/safetySlice';
import supplierReducer from 'features/supplier/supplierSlice';
import itemReducer from 'features/item/itemSlice';
import storeReducer from 'features/store/storeSlice';
import receiptReducer from 'features/receipt/receiptSlice';
import jobPlanReducer from 'features/jobPlan/jobPlanSlice';
import typeReducer from 'features/types/typesSlice';
import statusReducer from 'features/status/statusSlice';
import measurementReducer from 'features/measurement/measurementSlice';
import filterOptionsReducer from 'features/filters/filterOptionsSlice';
import userReducer from 'features/user/userSlice';
import workRequestReducer from '../features/work-request/workRequestSlice';
import failureCauseReducer from 'features/failure-causes/failureCauseSlice';

const store = configureStore({
  reducer: {
    workOrders: workOrdersReducer,
    preventiveMaintenance: preventiveMaintenanceReducer,
    asset: assetReducer,
    location: locationReducer,
    meter: meterReducer,
    safety: safetyReducer,
    supplier: supplierReducer,
    item: itemReducer,
    store: storeReducer,
    receipt: receiptReducer,
    jobPlan: jobPlanReducer,
    type: typeReducer,
    status: statusReducer,
    measurement: measurementReducer,
    filterOptions: filterOptionsReducer,
    user: userReducer,
    workRequest: workRequestReducer,
    failureCause: failureCauseReducer,
  },
});

export default store;
