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
        console.log('Fetched Locations:', action.payload); // Debugging log
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchLocations.rejected, (state, action) => {
        console.error('Fetch Locations Failed:', action.payload); // Debugging log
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

// ✅ Add the missing selectors
export const selectFilteredData = (state) => state.location.data || [];
export const selectIsPending = (state) => state.location.loading;
export const selectLocationFilters = (state) => ({
  typeFilter: state.location.typeFilter,
  safetyFilter: state.location.safetyFilter,
  meterFilter: state.location.meterFilter,
  statusFilter: state.location.statusFilter,
});

export default locationSlice.reducer;