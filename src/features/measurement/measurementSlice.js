import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getUnits } from 'services/measurement-unit'; // Correct import

// Async thunk to fetch measurement data with caching
export const fetchMeasurements = createAsyncThunk('measurement/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // If we have data and it's less than 5 minutes old, return cached data
  if (state.measurement.data && state.measurement.data.length > 0 && state.measurement.lastFetched && (Date.now() - state.measurement.lastFetched < 5 * 60 * 1000)) {
    console.log('Units: Using cached data, last fetched:', new Date(state.measurement.lastFetched).toLocaleTimeString());
    return state.measurement.data;
  }

  try {
    console.log('Units: Cache miss or expired, fetching fresh data');
    const data = await getUnits(); // Correct API call
    // Sort data by createdAt in descending order (newest first)
    const sortedData = [...data].sort((a, b) => {
      const dateA = new Date(a.createdAt || a.updatedAt);
      const dateB = new Date(b.createdAt || b.updatedAt);
      return dateB - dateA;
    });
    return sortedData;
  } catch (error) {
    console.error('Units: Fetch failed', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch units');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  lastFetched: null,
  entityFilter: [],
  statusFilter: '',
  codeFilter: [] // Array of code strings
};

const measurementSlice = createSlice({
  name: 'measurement',
  initialState,
  reducers: {
    setEntityFilter: (state, action) => {
      state.entityFilter = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    setCodeFilter: (state, action) => {
      // Ensure we're storing just the code strings
      state.codeFilter = action.payload.map((item) => item.code);
    },
    invalidateCache: (state) => {
      console.log('Units: Cache invalidated');
      state.lastFetched = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMeasurements.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMeasurements.fulfilled, (state, action) => {
        console.log('Units: Data updated, cache timestamp:', new Date(Date.now()).toLocaleTimeString());
        state.loading = false;
        // Sort data by createdAt in descending order (newest first)
        state.data = [...action.payload].sort((a, b) => {
          const dateA = new Date(a.createdAt || a.updatedAt);
          const dateB = new Date(b.createdAt || b.updatedAt);
          return dateB - dateA;
        });
        state.lastFetched = Date.now();
      })
      .addCase(fetchMeasurements.rejected, (state, action) => {
        console.error('Units: Fetch failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setEntityFilter, setStatusFilter, setCodeFilter, invalidateCache } = measurementSlice.actions;

// Selectors
export const selectMeasurementData = (state) => state.measurement.data;
export const selectMeasurementLoading = (state) => state.measurement.loading;
export const selectMeasurementFilters = (state) => ({
  entityFilter: state.measurement.entityFilter,
  statusFilter: state.measurement.statusFilter,
  codeFilter: state.measurement.codeFilter.map((code) => ({ code })) // Convert back to objects for Autocomplete
});

// Add selector for filtered data
export const selectFilteredMeasurements = (state) => {
  const { data, entityFilter, statusFilter, codeFilter } = state.measurement;

  if (!entityFilter.length && !statusFilter && !codeFilter.length) return data;

  return data.filter((measurement) => {
    const matchesEntity = entityFilter.length > 0 ? entityFilter.includes(measurement.entity) : true;
    const matchesStatus = statusFilter ? measurement.status === statusFilter : true;
    const matchesCode = codeFilter.length > 0 ? codeFilter.includes(measurement.code) : true;
    return matchesEntity && matchesStatus && matchesCode;
  });
};

export default measurementSlice.reducer;
