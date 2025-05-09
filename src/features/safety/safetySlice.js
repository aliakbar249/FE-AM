import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getSafetyItems } from 'services/safety'; // Replace with your actual API call
import { getActiveSafties } from 'services/safety'; // Replace with your actual API call

// Async thunk to fetch safety items with caching
export const fetchSafetyItems = createAsyncThunk('safety/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already cached
  if (state.safety.data.length > 0) {
    console.log('Using cached safety items...');
    return state.safety.data; // Return cached data
  }

  try {
    console.log('Fetching safety items from API...');
    const data = await getSafetyItems(); // API call
    const safetyList = await getActiveSafties();
    console.log("SAFETLY L*IST FROM SLICE", safetyList)
    return data;
  } catch (error) {
    console.error('Error fetching safety items:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch safety items');
  }
});

const safetySlice = createSlice({
  name: 'safety',
  initialState: {
    data: [],
    loading: false,
    error: null,
    statusFilter: '' // Add this field for filters
  },
  reducers: {
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSafetyItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSafetyItems.fulfilled, (state, action) => {
        console.log('Fetched Safety Items:', action.payload);
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchSafetyItems.rejected, (state, action) => {
        console.error('Fetch Safety Items Failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setStatusFilter } = safetySlice.actions;

// Selectors
export const selectSafetyData = (state) => state.safety.data;
export const selectSafetyLoading = (state) => state.safety.loading;
export const selectSafetyFilters = (state) => ({
  statusFilter: state.safety.statusFilter
});

// Add selector for filtered data
export const selectFilteredSafetyData = (state) => {
  const { data, statusFilter } = state.safety;

  if (!statusFilter) return data;

  return data.filter((item) => item.status === statusFilter);
};

export default safetySlice.reducer;
