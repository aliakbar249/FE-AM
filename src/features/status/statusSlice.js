import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getStatuses } from 'services/status'; // Replace with your actual API call

// Async thunk to fetch status data
export const fetchStatuses = createAsyncThunk('status/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already fetched
  if (state.status.isFetched) {
    console.log('Using cached status data...');
    return state.status.data; // Return cached data
  }

  try {
    console.log('Fetching status data from API...');
    const response = await getStatuses(); // API call
    return response;
  } catch (error) {
    console.error('Error fetching statuses:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch statuses');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  isFetched: false, // Cache flag
  entityFilter: [],
  statusFilter: '',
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
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStatuses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStatuses.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.isFetched = true; // Mark data as fetched
      })
      .addCase(fetchStatuses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setEntityFilter, setStatusFilter } = statusSlice.actions;

export const selectStatusData = (state) => state.status.data;
export const selectStatusLoading = (state) => state.status.loading;
export const selectStatusFilters = (state) => ({
  entityFilter: state.status.entityFilter,
  statusFilter: state.status.statusFilter,
});

export default statusSlice.reducer;