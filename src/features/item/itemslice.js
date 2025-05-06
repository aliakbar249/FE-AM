import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getItems } from 'services/item'; // Replace with your actual API call

// Async thunk to fetch item data with caching
export const fetchItems = createAsyncThunk('item/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already cached
  if (state.item.data.length > 0) {
    console.log('Using cached item data...');
    return state.item.data;
  }

  try {
    console.log('Fetching item data from API...');
    const data = await getItems();
    return data;
  } catch (error) {
    console.error('Error fetching items:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch items');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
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
        console.log('Fetched Items:', action.payload);
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchItems.rejected, (state, action) => {
        console.error('Fetch Items Failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setStatusFilter, setIsSparePart, setIsServiceItem } = itemSlice.actions;

// Selectors
export const selectItemData = (state) => state.item.data;
export const selectItemLoading = (state) => state.item.loading;
export const selectItemFilters = (state) => ({
  statusFilter: state.item.statusFilter,
  isSparePart: state.item.isSparePart,
  isServiceItem: state.item.isServiceItem,
});

// Add selector for filtered data
export const selectFilteredItems = (state) => {
  const { data, statusFilter, isSparePart, isServiceItem } = state.item;
  
  if (!statusFilter && !isSparePart && !isServiceItem) return data;

  return data.filter((item) => {
    const matchesStatus = statusFilter ? item.status === statusFilter : true;
    const matchesIsSparePart = isSparePart ? item.isSparePart === isSparePart : true;
    const matchesIsServiceItem = isServiceItem ? item.isServiceItem === isServiceItem : true;

    return matchesStatus && matchesIsSparePart && matchesIsServiceItem;
  });
};

export default itemSlice.reducer;