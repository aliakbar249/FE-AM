import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getLocations } from 'services/location';

export const fetchLocations = createAsyncThunk('location/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();
  
  // If we have data and it's less than 5 minutes old, return cached data
  if (state.location.data && state.location.data.length > 0 && state.location.lastFetched && (Date.now() - state.location.lastFetched < 5 * 60 * 1000)) {
    console.log('Locations: Using cached data, last fetched:', new Date(state.location.lastFetched).toLocaleTimeString());
    return state.location.data;
  }

  try {
    console.log('Locations: Cache miss or expired, fetching fresh data');
    const data = await getLocations();
    // Sort data by createdAt in descending order (newest first)
    const sortedData = [...data].sort((a, b) => {
      const dateA = new Date(a.createdAt || a.updatedAt);
      const dateB = new Date(b.createdAt || b.updatedAt);
      return dateB - dateA;
    });
    return sortedData;
  } catch (error) {
    console.error('Locations: Fetch failed', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch locations');
  }
});

const locationSlice = createSlice({
  name: 'location',
  initialState: {
    data: [],
    loading: false,
    error: null,
    lastFetched: null,

    // Filters
    typeFilter: [],
    safetyFilter: [],
    meterFilter: [],
    statusFilter: ''
  },
  reducers: {
    setTypeFilter: (state, action) => {
      state.typeFilter = action.payload;
    },
    setSafetyFilter: (state, action) => {
      state.safetyFilter = action.payload;
    },
    setMeterFilter: (state, action) => {
      state.meterFilter = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    invalidateCache: (state) => {
      console.log('Locations: Cache invalidated');
      state.lastFetched = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLocations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLocations.fulfilled, (state, action) => {
        console.log('Locations: Data updated, cache timestamp:', new Date(Date.now()).toLocaleTimeString());
        state.loading = false;
        // Sort data by createdAt in descending order (newest first)
        state.data = [...action.payload].sort((a, b) => {
          const dateA = new Date(a.createdAt || a.updatedAt);
          const dateB = new Date(b.createdAt || b.updatedAt);
          return dateB - dateA;
        });
        state.lastFetched = Date.now();
      })
      .addCase(fetchLocations.rejected, (state, action) => {
        console.error('Locations: Fetch failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setTypeFilter, setSafetyFilter, setMeterFilter, setStatusFilter, invalidateCache } = locationSlice.actions;

export const selectLocationFilters = (state) => ({
  typeFilter: state.location.typeFilter,
  safetyFilter: state.location.safetyFilter,
  meterFilter: state.location.meterFilter,
  statusFilter: state.location.statusFilter
});

export const selectLocationData = (state) => state.location.data;
export const selectLocationLoading = (state) => state.location.loading;
export const selectLocationError = (state) => state.location.error;

export const selectFilteredLocations = (state) => {
  const { data, statusFilter, typeFilter, safetyFilter, meterFilter } = state.location;

  if (!data) return [];

  if (!statusFilter && typeFilter.length === 0 && safetyFilter.length === 0 && meterFilter.length === 0) {
    return data;
  }

  const typeFilterIdsArray = typeFilter.map((item) => item._id);
  const safetyFilterIdsArray = safetyFilter.map((item) => item._id);
  const meterFilterIdsArray = meterFilter.map((item) => item._id);

  const matchesCriteria = (item) => {
    console.log('Filtering location:', {
      item,
      statusFilter,
      typeFilterIdsArray,
      safetyFilterIdsArray,
      meterFilterIdsArray
    });

    const matchesStatus = statusFilter ? item.status?.toLowerCase() === statusFilter.toLowerCase() : true;

    const matchesType = typeFilter.length > 0 ? typeFilterIdsArray.includes(item.typeConfig?._id) : true;

    const matchesSafety = safetyFilter.length > 0 ? safetyFilterIdsArray.includes(item.safetyConfig?._id) : true;

    const matchesMeter = meterFilter.length > 0 ? meterFilterIdsArray.includes(item.meterConfig?._id) : true;

    console.log('Filter matches:', {
      matchesStatus,
      matchesType,
      matchesSafety,
      matchesMeter
    });

    return matchesStatus && matchesType && matchesSafety && matchesMeter;
  };

  const filteredData = data.filter(matchesCriteria);
  console.log('Filtered locations:', filteredData);
  return filteredData;
};

export default locationSlice.reducer;
