import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getMeters } from 'services/meter'; // Import the API function

export const readingTypeEnum = ['actual', 'delta'];
export const meterTypeEnum = ['continuous', 'characteristics', 'gauge']; // Define and export only once

const initialState = {
  rawData: [],
  filteredData: [],
  statusFilter: '',
  unitFilter: [],
  readingTypeFilter: '',
  meterTypeFilter: '',
  isPending: false,
  error: null,
  isFetched: false, // Add a flag to track if data is fetched
};

// Define the fetchMeters async thunk with caching logic
export const fetchMeters = createAsyncThunk('meter/fetchMeters', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Debugging log
  console.log('isFetched:', state.meter.isFetched);

  // Check if data is already fetched
  if (state.meter.isFetched) {
    console.log('Using cached meter data...');
    return state.meter.rawData; // Return cached data
  }

  try {
    console.log('Fetching meter data from API...');
    const response = await getMeters(); // Call the API function
    return response; // Return the data
  } catch (error) {
    console.error('Error fetching meter data:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch meters');
  }
});

const meterSlice = createSlice({
  name: 'meter',
  initialState,
  reducers: {
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    setUnitFilter: (state, action) => {
      state.unitFilter = action.payload;
    },
    setReadingTypeFilter: (state, action) => {
      state.readingTypeFilter = action.payload;
    },
    setMeterTypeFilter: (state, action) => {
      state.meterTypeFilter = action.payload;
    },
    setRawData: (state, action) => {
      state.rawData = action.payload;
    },
    setFilteredData: (state, action) => {
      state.filteredData = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMeters.pending, (state) => {
        state.isPending = true;
        state.error = null;
      })
      .addCase(fetchMeters.fulfilled, (state, action) => {
        console.log('Fetched Meters:', action.payload); // Debugging log
        state.isPending = false;
        state.rawData = action.payload;
        state.filteredData = action.payload;
        state.isFetched = true; // Mark data as fetched
        console.log('isFetched set to true'); // Debugging log
      })
      .addCase(fetchMeters.rejected, (state, action) => {
        console.error('Fetch Meters Failed:', action.payload); // Debugging log
        state.isPending = false;
        state.error = action.payload;
      });
  },
});

export const {
  setStatusFilter,
  setUnitFilter,
  setReadingTypeFilter,
  setMeterTypeFilter,
  setRawData,
  setFilteredData,
} = meterSlice.actions;

export default meterSlice.reducer;

// ✅ Export Selectors
export const selectFilteredData = (state) => state.meter.filteredData;
export const selectIsPending = (state) => state.meter.isPending;
export const selectStatusFilter = (state) => state.meter.statusFilter;
export const selectUnitFilter = (state) => state.meter.unitFilter;
export const selectReadingTypeFilter = (state) => state.meter.readingTypeFilter;
export const selectMeterTypeFilter = (state) => state.meter.meterTypeFilter;