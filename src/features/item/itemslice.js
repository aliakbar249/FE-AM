import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getItems } from 'services/item'; // Replace with your actual API call

// Async thunk to fetch item data
export const fetchItems = createAsyncThunk('item/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already fetched
  if (state.item.isFetched) {
    console.log('Using cached item data...');
    return state.item.data; // Return cached data
  }

  try {
    console.log('Fetching item data from API...');
    const response = await getItems(); // API call
    return response;
  } catch (error) {
    console.error('Error fetching items:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch items');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  isFetched: false, // Cache flag
  statusFilter: '',
  isSparePart: false,
  isServiceItem: false,
};

const itemSlice = createSlice({
  name: 'item',
  initialState,
  reducers: {
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    setIsSparePart: (state, action) => {
      state.isSparePart = action.payload;
    },
    setIsServiceItem: (state, action) => {
      state.isServiceItem = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.isFetched = true; // Mark data as fetched
      })
      .addCase(fetchItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setStatusFilter, setIsSparePart, setIsServiceItem } = itemSlice.actions;

export const selectItemData = (state) => state.item.data;
export const selectItemLoading = (state) => state.item.loading;
export const selectItemFilters = (state) => ({
  statusFilter: state.item.statusFilter,
  isSparePart: state.item.isSparePart,
  isServiceItem: state.item.isServiceItem,
});

export default itemSlice.reducer;