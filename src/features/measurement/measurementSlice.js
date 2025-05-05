import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getUnits } from 'services/measurement-unit'; // Correct import

// Async thunk to fetch measurement data
export const fetchMeasurements = createAsyncThunk('measurement/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  if (state.measurement.isFetched) {
    console.log('Using cached measurement data...');
    return state.measurement.data; // Return cached data
  }

  try {
    console.log('Fetching measurement data from API...');
    const response = await getUnits(); // Correct API call
    return response;
  } catch (error) {
    console.error('Error fetching measurements:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch measurements');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  isFetched: false, // Cache flag
  entityFilter: [],
  statusFilter: '',
  codeFilter: [], // Added codeFilter for filters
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
      state.codeFilter = action.payload; // Added setCodeFilter reducer
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMeasurements.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMeasurements.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.isFetched = true; // Mark data as fetched
      })
      .addCase(fetchMeasurements.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setEntityFilter, setStatusFilter, setCodeFilter } = measurementSlice.actions; // Export setCodeFilter

export const selectMeasurementData = (state) => state.measurement.data;
export const selectMeasurementLoading = (state) => state.measurement.loading;
export const selectMeasurementFilters = (state) => ({
  entityFilter: state.measurement.entityFilter,
  statusFilter: state.measurement.statusFilter,
  codeFilter: state.measurement.codeFilter, // Added codeFilter to selector
});

export default measurementSlice.reducer;