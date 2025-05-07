import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getStatuses } from 'services/status'; // Replace with your actual API call

// Async thunk to fetch status data with caching
export const fetchStatuses = createAsyncThunk('status/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already cached
  if (state.status.data.length > 0) {
    console.log('Using cached status data...');
    return state.status.data; // Return cached data
  }

  try {
    console.log('Fetching status data from API...');
    const data = await getStatuses(); // API call
    return data;
  } catch (error) {
    console.error('Error fetching status data:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch statuses');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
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
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStatuses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStatuses.fulfilled, (state, action) => {
        console.log('Fetched Statuses:', action.payload);
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchStatuses.rejected, (state, action) => {
        console.error('Fetch Statuses Failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setEntityFilter, setStatusFilter } = statusSlice.actions;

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
