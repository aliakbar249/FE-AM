import { configureStore } from '@reduxjs/toolkit';
import workOrdersReducer from '../features/workOrders/workOrdersSlice';

const store = configureStore({
  reducer: {
    workOrders: workOrdersReducer,
  },
});

export default store;
