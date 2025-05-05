import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getStores } from 'services/store'; // Replace with your actual API call

// Async thunk to fetch store data
export const fetchStores = createAsyncThunk('store/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already fetched
  if (state.store.isFetched) {
    console.log('Using cached store data...');
    return state.store.data; // Return cached data
  }

  try {
    console.log('Fetching store data from API...');
    const response = await getStores(); // API call
    return response;
  } catch (error) {
    console.error('Error fetching stores:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch stores');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  isFetched: false, // Cache flag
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
        state.loading = false;
        state.data = action.payload;
        state.isFetched = true; // Mark data as fetched
      })
      .addCase(fetchStores.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setStatusFilter } = storeSlice.actions;

export const selectStoreData = (state) => state.store.data;
export const selectStoreLoading = (state) => state.store.loading;
export const selectStoreFilters = (state) => ({
  statusFilter: state.store.statusFilter,
});

export default storeSlice.reducer;