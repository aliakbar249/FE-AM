import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getSafetyItems } from 'services/safety'; // Replace with your actual API call
import { getActiveSafties } from 'services/safety'; // Replace with your actual API call

// Async thunk to fetch safety items with caching
export const fetchSafetyItems = createAsyncThunk('safety/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // If we have data and it's less than 5 minutes old, return cached data
  if (state.safety.data && state.safety.data.length > 0 && state.safety.lastFetched && (Date.now() - state.safety.lastFetched < 5 * 60 * 1000)) {
    console.log('Safety: Using cached data, last fetched:', new Date(state.safety.lastFetched).toLocaleTimeString());
    return state.safety.data;
  }

  try {
    console.log('Safety: Cache miss or expired, fetching fresh data');
    const data = await getSafetyItems();
    const safetyList = await getActiveSafties();
    console.log("SAFETLY LIST FROM SLICE", safetyList);
    // Sort data by createdAt in descending order (newest first)
    const sortedData = [...data].sort((a, b) => {
      const dateA = new Date(a.createdAt || a.updatedAt);
      const dateB = new Date(b.createdAt || b.updatedAt);
      return dateB - dateA;
    });
    return sortedData;
  } catch (error) {
    console.error('Safety: Fetch failed', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch safety items');
  }
});

const safetySlice = createSlice({
  name: 'safety',
  initialState: {
    data: [],
    loading: false,
    error: null,
    lastFetched: null,
    statusFilter: '' // Add this field for filters
  },
  reducers: {
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    invalidateCache: (state) => {
      console.log('Safety: Cache invalidated');
      state.lastFetched = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSafetyItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSafetyItems.fulfilled, (state, action) => {
        console.log('Safety: Data updated, cache timestamp:', new Date(Date.now()).toLocaleTimeString());
        state.loading = false;
        // Sort data by createdAt in descending order (newest first)
        state.data = [...action.payload].sort((a, b) => {
          const dateA = new Date(a.createdAt || a.updatedAt);
          const dateB = new Date(b.createdAt || b.updatedAt);
          return dateB - dateA;
        });
        state.lastFetched = Date.now();
      })
      .addCase(fetchSafetyItems.rejected, (state, action) => {
        console.error('Safety: Fetch failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setStatusFilter, invalidateCache } = safetySlice.actions;

// Selectors
export const selectSafetyData = (state) => state.safety.data;
export const selectSafetyLoading = (state) => state.safety.loading;
export const selectSafetyFilters = (state) => ({
  statusFilter: state.safety.statusFilter
});

// Add selector for filtered data
export const selectFilteredSafetyData = (state) => {
  const { data, statusFilter } = state.safety;

  if (!statusFilter) return data;

  return data.filter((item) => item.status === statusFilter);
};

export default safetySlice.reducer;
