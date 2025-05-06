import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getLocations } from 'services/location'; // Replace with your API call

export const fetchLocations = createAsyncThunk('location/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already fetched
  if (state.location.data && state.location.data.length > 0) {
    console.log('Using cached data');
    return state.location.data; // Use cached data
  }

  try {
    console.log('Fetching data from API...');
    const data = await getLocations();
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch locations');
  }
});

const locationSlice = createSlice({
  name: 'location',
  initialState: {
    data: [],
    loading: false,
    error: null,

    // Filters
    typeFilter: [],
    safetyFilter: [],
    meterFilter: [],
    statusFilter: '',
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
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLocations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLocations.fulfilled, (state, action) => {
        console.log('Fetched Locations:', action.payload);
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchLocations.rejected, (state, action) => {
        console.error('Fetch Locations Failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setTypeFilter,
  setSafetyFilter,
  setMeterFilter,
  setStatusFilter,
} = locationSlice.actions;

export const selectLocationFilters = (state) => ({
  typeFilter: state.location.typeFilter,
  safetyFilter: state.location.safetyFilter,
  meterFilter: state.location.meterFilter,
  statusFilter: state.location.statusFilter,
});

export const selectLocationData = (state) => state.location.data;
export const selectLocationLoading = (state) => state.location.loading;
export const selectLocationError = (state) => state.location.error;

export const selectFilteredLocations = (state) => {
  const { data, statusFilter, typeFilter, safetyFilter, meterFilter } = state.location;

  if (!data) return [];

  if (
    !statusFilter &&
    typeFilter.length === 0 &&
    safetyFilter.length === 0 &&
    meterFilter.length === 0
  ) {
    return data;
  }

  const typeFilterIdsArray = typeFilter.map((item) => item._id);
  const safetyFilterIdsArray = safetyFilter.map((item) => item._id);
  const meterFilterIdsArray = meterFilter.map((item) => item._id);

  const matchesCriteria = (item) => {
    // Debug logging
    console.log('Filtering location:', {
      item,
      statusFilter,
      typeFilterIdsArray,
      safetyFilterIdsArray,
      meterFilterIdsArray
    });

    const matchesStatus = statusFilter 
      ? item.status?.toLowerCase() === statusFilter.toLowerCase() 
      : true;
    
    const matchesType = typeFilter.length > 0 
      ? typeFilterIdsArray.includes(item.typeConfig?._id) 
      : true;
    
    const matchesSafety = safetyFilter.length > 0 
      ? safetyFilterIdsArray.includes(item.safetyConfig?._id) 
      : true;
    
    const matchesMeter = meterFilter.length > 0 
      ? meterFilterIdsArray.includes(item.meterConfig?._id) 
      : true;

    // Debug logging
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