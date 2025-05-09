import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getMeters } from 'services/meter'; // Import the API function

export const readingTypeEnum = ['actual', 'delta'];
export const meterTypeEnum = ['continuous', 'characteristics', 'guage'];
const initialState = {
  data: [],
  loading: false,
  error: null,
  lastFetched: null,
  statusFilter: '',
  unitFilter: [],
  readingTypeFilter: '',
  meterTypeFilter: ''
};

// Define the fetchMeters async thunk with caching logic
export const fetchMeters = createAsyncThunk('meter/fetchMeters', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // If we have data and it's less than 5 minutes old, return cached data
  if (state.meter.data && state.meter.data.length > 0 && state.meter.lastFetched && (Date.now() - state.meter.lastFetched < 5 * 60 * 1000)) {
    console.log('Meters: Using cached data, last fetched:', new Date(state.meter.lastFetched).toLocaleTimeString());
    return state.meter.data;
  }

  try {
    console.log('Meters: Cache miss or expired, fetching fresh data');
    const response = await getMeters();
    // Sort data by createdAt in descending order (newest first)
    const sortedData = [...response].sort((a, b) => {
      const dateA = new Date(a.createdAt || a.updatedAt);
      const dateB = new Date(b.createdAt || b.updatedAt);
      return dateB - dateA;
    });
    return sortedData;
  } catch (error) {
    console.error('Meters: Fetch failed', error);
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
    invalidateCache: (state) => {
      console.log('Meters: Cache invalidated');
      state.lastFetched = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMeters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMeters.fulfilled, (state, action) => {
        console.log('Meters: Data updated, cache timestamp:', new Date(Date.now()).toLocaleTimeString());
        state.loading = false;
        // Sort data by createdAt in descending order (newest first)
        state.data = [...action.payload].sort((a, b) => {
          const dateA = new Date(a.createdAt || a.updatedAt);
          const dateB = new Date(b.createdAt || b.updatedAt);
          return dateB - dateA;
        });
        state.lastFetched = Date.now();
      })
      .addCase(fetchMeters.rejected, (state, action) => {
        console.error('Meters: Fetch failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setStatusFilter, setUnitFilter, setReadingTypeFilter, setMeterTypeFilter, invalidateCache } = meterSlice.actions;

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

  if (!statusFilter && unitFilter.length === 0 && !readingTypeFilter && !meterTypeFilter) {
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

    const matchesStatus = statusFilter ? item.status?.toLowerCase() === statusFilter.toLowerCase() : true;

    const matchesUnit = unitFilter.length > 0 ? unitFilterIdsArray.includes(item.uomId) : true;

    const matchesReading = readingTypeFilter ? item.readingType === readingTypeFilter : true;

    const matchesMeter = meterTypeFilter ? item.meterType === meterTypeFilter : true;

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
