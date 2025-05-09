import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getStatuses } from 'services/status'; // Replace with your actual API call

// Async thunk to fetch status data with caching
export const fetchStatuses = createAsyncThunk('status/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // If we have data and it's less than 5 minutes old, return cached data
  if (state.status.data && state.status.data.length > 0 && state.status.lastFetched && (Date.now() - state.status.lastFetched < 5 * 60 * 1000)) {
    console.log('Statuses: Using cached data, last fetched:', new Date(state.status.lastFetched).toLocaleTimeString());
    return state.status.data;
  }

  try {
    console.log('Statuses: Cache miss or expired, fetching fresh data');
    const data = await getStatuses();
    // Sort data by createdAt in descending order (newest first)
    const sortedData = [...data].sort((a, b) => {
      const dateA = new Date(a.createdAt || a.updatedAt);
      const dateB = new Date(b.createdAt || b.updatedAt);
      return dateB - dateA;
    });
    return sortedData;
  } catch (error) {
    console.error('Statuses: Fetch failed', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch statuses');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  lastFetched: null,
  entityFilter: [],
  statusFilter: ''
};

const statusSlice = createSlice({
  name: 'status',
  initialState,
  reducers: {
    setEntityFilter: (state, action) => {
      state.entityFilter = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    invalidateCache: (state) => {
      console.log('Statuses: Cache invalidated');
      state.lastFetched = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStatuses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStatuses.fulfilled, (state, action) => {
        console.log('Statuses: Data updated, cache timestamp:', new Date(Date.now()).toLocaleTimeString());
        state.loading = false;
        // Sort data by createdAt in descending order (newest first)
        state.data = [...action.payload].sort((a, b) => {
          const dateA = new Date(a.createdAt || a.updatedAt);
          const dateB = new Date(b.createdAt || b.updatedAt);
          return dateB - dateA;
        });
        state.lastFetched = Date.now();
      })
      .addCase(fetchStatuses.rejected, (state, action) => {
        console.error('Statuses: Fetch failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setEntityFilter, setStatusFilter, invalidateCache } = statusSlice.actions;

// Selectors
export const selectStatusData = (state) => state.status.data;
export const selectStatusLoading = (state) => state.status.loading;
export const selectStatusFilters = (state) => ({
  entityFilter: state.status.entityFilter,
  statusFilter: state.status.statusFilter
});

// Add selector for filtered data
export const selectFilteredStatuses = (state) => {
  const { data, entityFilter, statusFilter } = state.status;

  if (!entityFilter.length && !statusFilter) return data;

  return data.filter((status) => {
    const matchesEntity = entityFilter.length > 0 ? entityFilter.includes(status.entity) : true;
    const matchesStatus = statusFilter ? status.status === statusFilter : true;
    return matchesEntity && matchesStatus;
  });
};

export default statusSlice.reducer;
