import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getUnits } from 'services/measurement-unit'; // Correct import

// Async thunk to fetch measurement data with caching
export const fetchMeasurements = createAsyncThunk('measurement/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already cached
  if (state.measurement.data.length > 0) {
    console.log('Using cached measurement data...');
    return state.measurement.data; // Return cached data
  }

  try {
    console.log('Fetching measurement data from API...');
    const data = await getUnits(); // Correct API call
    return data;
  } catch (error) {
    console.error('Error fetching measurement data:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch measurements');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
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
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMeasurements.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMeasurements.fulfilled, (state, action) => {
        console.log('Fetched Measurements:', action.payload);
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchMeasurements.rejected, (state, action) => {
        console.error('Fetch Measurements Failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setEntityFilter, setStatusFilter, setCodeFilter } = measurementSlice.actions;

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
