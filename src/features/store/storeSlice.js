import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getStores } from 'services/store'; // Replace with your actual API call

// Async thunk to fetch store data with caching
export const fetchStores = createAsyncThunk('store/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already cached
  if (state.store.data.length > 0) {
    console.log('Using cached store data...');
    return state.store.data; // Return cached data
  }

  try {
    console.log('Fetching store data from API...');
    const data = await getStores(); // API call
    return data;
  } catch (error) {
    console.error('Error fetching store data:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch stores');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  statusFilter: '',
};

const storeSlice = createSlice({
  name: 'store',
  initialState,
  reducers: {
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStores.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStores.fulfilled, (state, action) => {
        console.log('Fetched Stores:', action.payload);
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchStores.rejected, (state, action) => {
        console.error('Fetch Stores Failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setStatusFilter } = storeSlice.actions;

// Selectors
export const selectStoreData = (state) => state.store.data;
export const selectStoreLoading = (state) => state.store.loading;
export const selectStoreFilters = (state) => ({
  statusFilter: state.store.statusFilter,
});

// Add selector for filtered data
export const selectFilteredStores = (state) => {
  const { data, statusFilter } = state.store;
  
  if (!statusFilter) return data;

  return data.filter((store) => store.status === statusFilter);
};

export default storeSlice.reducer;