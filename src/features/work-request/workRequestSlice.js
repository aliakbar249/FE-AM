import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getWorkRequests } from 'services/work-request-configuration';

// Thunk to fetch work requests
export const fetchWorkRequests = createAsyncThunk('workRequest/fetchWorkRequests', async (_, { getState, rejectWithValue }) => {
  try {
    const state = getState();
    const { lastFetched, data } = state.workRequest;
    // If we have data and it's less than 5 minutes old, return cached data
    if (data && data.length > 0 && lastFetched && Date.now() - lastFetched < 5 * 60 * 1000) {
      return data;
    }
    const response = await getWorkRequests();
    return response;
  } catch (error) {
    console.error('Work Requests: Fetch failed', error);
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch work requests');
  }
});

const initialState = {
  data: [],
  isPending: false,
  error: null,
  lastFetched: null,
  statusFilter: '',
  priorityFilter: [],
  locationFilter: [],
  assetFilter: [],
};

const workRequestSlice = createSlice({
  name: 'workRequest',
  initialState,
  reducers: {
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    setPriorityFilter: (state, action) => {
      state.priorityFilter = action.payload;
    },
    setLocationFilter: (state, action) => {
      state.locationFilter = action.payload;
    },
    setAssetFilter: (state, action) => {
      state.assetFilter = action.payload;
    },
    invalidateCache: (state) => {
      state.lastFetched = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkRequests.pending, (state) => {
        state.isPending = true;
        state.error = null;
      })
      .addCase(fetchWorkRequests.fulfilled, (state, action) => {
        state.data = action.payload;
        state.isPending = false;
        state.lastFetched = Date.now();
      })
      .addCase(fetchWorkRequests.rejected, (state, action) => {
        state.isPending = false;
        state.error = action.payload;
      });
  }
});

export const { setStatusFilter, setPriorityFilter, setLocationFilter, setAssetFilter, invalidateCache } = workRequestSlice.actions;

export const selectWorkRequests = (state) => state.workRequest.data;
export const selectIsLoading = (state) => state.workRequest.isPending;
export const selectWorkRequestError = (state) => state.workRequest.error;

export const selectWorkRequestFilters = (state) => ({
  statusFilter: state.workRequest.statusFilter,
  priorityFilter: state.workRequest.priorityFilter,
  locationFilter: state.workRequest.locationFilter,
  assetFilter: state.workRequest.assetFilter,
});

export const selectFilteredWorkRequests = (state) => {
  const { data, statusFilter, priorityFilter, locationFilter, assetFilter } = state.workRequest;
  if (!data) return [];
  return data.filter((item) => {
    const matchesStatus = !statusFilter || item.status === statusFilter;
    const matchesPriority = priorityFilter.length === 0 || priorityFilter.includes(item.priority);
    const matchesLocation = locationFilter.length === 0 || locationFilter.includes(item.loc_id);
    const matchesAsset = assetFilter.length === 0 || assetFilter.includes(item.asset_id);
    return matchesStatus && matchesPriority && matchesLocation && matchesAsset;
  });
};

export default workRequestSlice.reducer; 