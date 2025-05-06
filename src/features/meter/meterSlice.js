import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getMeters } from 'services/meter'; // Import the API function

export const readingTypeEnum = ['actual', 'delta'];
export const meterTypeEnum = ['continuous', 'characteristics', 'guage']; 
const initialState = {
  data: [],
  loading: false,
  error: null,
  statusFilter: '',
  unitFilter: [],
  readingTypeFilter: '',
  meterTypeFilter: '',
};

// Define the fetchMeters async thunk with caching logic
export const fetchMeters = createAsyncThunk('meter/fetchMeters', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already fetched
  if (state.meter.data && state.meter.data.length > 0) {
    console.log('Using cached meter data...');
    return state.meter.data; // Return cached data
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
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMeters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMeters.fulfilled, (state, action) => {
        console.log('Fetched Meters:', action.payload); // Debugging log
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchMeters.rejected, (state, action) => {
        console.error('Fetch Meters Failed:', action.payload); // Debugging log
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setStatusFilter,
  setUnitFilter,
  setReadingTypeFilter,
  setMeterTypeFilter,
} = meterSlice.actions;

// Selectors
export const selectMeterData = (state) => state.meter.data;
export const selectMeterLoading = (state) => state.meter.loading;
export const selectMeterError = (state) => state.meter.error;
export const selectStatusFilter = (state) => state.meter.statusFilter;
export const selectUnitFilter = (state) => state.meter.unitFilter;
export const selectReadingTypeFilter = (state) => state.meter.readingTypeFilter;
export const selectMeterTypeFilter = (state) => state.meter.meterTypeFilter;

export const selectFilteredMeters = (state) => {
  const { data, statusFilter, unitFilter, readingTypeFilter, meterTypeFilter } = state.meter;

  if (!data) return [];

  if (
    !statusFilter &&
    unitFilter.length === 0 &&
    !readingTypeFilter &&
    !meterTypeFilter
  ) {
    return data;
  }

  const unitFilterIdsArray = unitFilter.map((item) => item._id);

  const matchesCriteria = (item) => {
    // Debug logging
    console.log('Filtering meter:', {
      item,
      statusFilter,
      unitFilterIdsArray,
      readingTypeFilter,
      meterTypeFilter
    });

    const matchesStatus = statusFilter 
      ? item.status?.toLowerCase() === statusFilter.toLowerCase() 
      : true;
    
    const matchesUnit = unitFilter.length > 0 
      ? unitFilterIdsArray.includes(item.uomId) 
      : true;
    
    const matchesReading = readingTypeFilter 
      ? item.readingType === readingTypeFilter 
      : true;
    
    const matchesMeter = meterTypeFilter 
      ? item.meterType === meterTypeFilter
      : true;

    // Debug logging
    console.log('Filter matches:', {
      matchesStatus,
      matchesUnit,
      matchesReading,
      matchesMeter
    });
    
    return matchesStatus && matchesUnit && matchesReading && matchesMeter;
  };

  const filteredData = data.filter(matchesCriteria);
  console.log('Filtered meters:', filteredData);
  return filteredData;
};

export default meterSlice.reducer;