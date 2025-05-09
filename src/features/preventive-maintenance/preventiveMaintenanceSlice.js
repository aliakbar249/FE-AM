// preventiveMaintenanceSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getPreventiveMaintenance } from 'services/pm';

export const fetchPreventiveMaintenance = createAsyncThunk(
  'preventiveMaintenance/fetchPreventiveMaintenance',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      const { lastFetched, data } = state.preventiveMaintenance;
      
      // If we have data and it's less than 5 minutes old, return cached data
      if (data && data.length > 0 && lastFetched && (Date.now() - lastFetched < 5 * 60 * 1000)) {
        console.log('PM: Using cached data, last fetched:', new Date(lastFetched).toLocaleTimeString());
        return data;
      }

      console.log('PM: Cache miss or expired, fetching fresh data');
      const response = await getPreventiveMaintenance();
      return response;
    } catch (error) {
      console.error('PM: Fetch failed', error);
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to fetch preventive maintenance data'
      );
    }
  }
);

const initialState = {
  data: [],
  isPending: false,
  error: null,
  lastFetched: null,
  loaded: false
};

const preventiveMaintenanceSlice = createSlice({
  name: 'preventiveMaintenance',
  initialState,
  reducers: {
    invalidateCache: (state) => {
      console.log('PM: Cache invalidated');
      state.lastFetched = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPreventiveMaintenance.pending, (state) => {
        state.isPending = true;
        state.error = null;
      })
      .addCase(fetchPreventiveMaintenance.fulfilled, (state, action) => {
        state.data = action.payload;
        state.isPending = false;
        state.lastFetched = Date.now();
        state.loaded = true;
        console.log('PM: Data updated, cache timestamp:', new Date(state.lastFetched).toLocaleTimeString());
      })
      .addCase(fetchPreventiveMaintenance.rejected, (state, action) => {
        state.isPending = false;
        state.error = action.payload;
      });
  },
});

export const { invalidateCache } = preventiveMaintenanceSlice.actions;
export const selectPreventiveMaintenanceData = (state) => state.preventiveMaintenance.data;
export const selectPreventiveMaintenanceLoading = (state) => state.preventiveMaintenance.isPending;
export const selectPreventiveMaintenanceLoaded = (state) => state.preventiveMaintenance.loaded;
export default preventiveMaintenanceSlice.reducer;
