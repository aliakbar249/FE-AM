import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getWorkOrders } from 'services/work-order';

// Thunk to fetch work orders
export const fetchWorkOrders = createAsyncThunk(
  'workOrders/fetchWorkOrders',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      const { lastFetched, data } = state.workOrders;
      
      // If we have data and it's less than 5 minutes old, return cached data
      if (data && data.length > 0 && lastFetched && (Date.now() - lastFetched < 5 * 60 * 1000)) {
        console.log('Work Orders: Using cached data, last fetched:', new Date(lastFetched).toLocaleTimeString());
        return data;
      }

      console.log('Work Orders: Cache miss or expired, fetching fresh data');
      const response = await getWorkOrders();
      return response;
    } catch (error) {
      console.error('Work Orders: Fetch failed', error);
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to fetch work orders'
      );
    }
  }
);

const initialState = {
  data: [],
  isPending: false,
  error: null,
  viewType: 'list',
  lastFetched: null,
  viewEnum: {
    list: 'list',
    calendar: 'calendar', 
  },
};

const workOrdersSlice = createSlice({
  name: 'workOrders',
  initialState,
  reducers: {
    setViewType: (state, action) => {
      state.viewType = action.payload;
    },
    invalidateCache: (state) => {
      console.log('Work Orders: Cache invalidated');
      state.lastFetched = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkOrders.pending, (state) => {
        state.isPending = true;
        state.error = null;
      })
      .addCase(fetchWorkOrders.fulfilled, (state, action) => {
        state.data = action.payload;
        state.isPending = false;
        state.lastFetched = Date.now();
        console.log('Work Orders: Data updated, cache timestamp:', new Date(state.lastFetched).toLocaleTimeString());
      })
      .addCase(fetchWorkOrders.rejected, (state, action) => {
        state.isPending = false;
        state.error = action.payload;
      });
  },
});

export const { setViewType, invalidateCache } = workOrdersSlice.actions;
export const selectWorkOrders = (state) => state.workOrders.data;
export const selectIsLoading = (state) => state.workOrders.isPending;
export default workOrdersSlice.reducer;
