import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getStores } from 'services/store'; // Replace with your actual API call

// Async thunk to fetch store data with caching
export const fetchStores = createAsyncThunk('store/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // If we have data and it's less than 5 minutes old, return cached data
  if (state.store.data && state.store.data.length > 0 && state.store.lastFetched && (Date.now() - state.store.lastFetched < 5 * 60 * 1000)) {
    console.log('Stores: Using cached data, last fetched:', new Date(state.store.lastFetched).toLocaleTimeString());
    return state.store.data;
  }

  try {
    console.log('Stores: Cache miss or expired, fetching fresh data');
    const data = await getStores();
    // Sort data by createdAt in descending order (newest first)
    const sortedData = [...data].sort((a, b) => {
      const dateA = new Date(a.createdAt || a.updatedAt);
      const dateB = new Date(b.createdAt || b.updatedAt);
      return dateB - dateA;
    });
    return sortedData;
  } catch (error) {
    console.error('Stores: Fetch failed', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch stores');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  lastFetched: null,
  statusFilter: '',
};

const storeSlice = createSlice({
  name: 'store',
  initialState,
  reducers: {
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    invalidateCache: (state) => {
      console.log('Stores: Cache invalidated');
      state.lastFetched = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStores.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStores.fulfilled, (state, action) => {
        console.log('Stores: Data updated, cache timestamp:', new Date(Date.now()).toLocaleTimeString());
        state.loading = false;
        // Sort data by createdAt in descending order (newest first)
        state.data = [...action.payload].sort((a, b) => {
          const dateA = new Date(a.createdAt || a.updatedAt);
          const dateB = new Date(b.createdAt || b.updatedAt);
          return dateB - dateA;
        });
        state.lastFetched = Date.now();
      })
      .addCase(fetchStores.rejected, (state, action) => {
        console.error('Stores: Fetch failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setStatusFilter, invalidateCache } = storeSlice.actions;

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