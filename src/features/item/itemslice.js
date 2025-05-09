import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getItems } from 'services/item'; // Replace with your actual API call

export const fetchItems = createAsyncThunk('item/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // If we have data and it's less than 5 minutes old, return cached data
  if (state.item.data && state.item.data.length > 0 && state.item.lastFetched && (Date.now() - state.item.lastFetched < 5 * 60 * 1000)) {
    console.log('Items: Using cached data, last fetched:', new Date(state.item.lastFetched).toLocaleTimeString());
    return state.item.data;
  }

  try {
    console.log('Items: Cache miss or expired, fetching fresh data');
    const data = await getItems();
    // Sort data by createdAt in descending order (newest first)
    const sortedData = [...data].sort((a, b) => {
      const dateA = new Date(a.createdAt || a.updatedAt);
      const dateB = new Date(b.createdAt || b.updatedAt);
      return dateB - dateA;
    });
    return sortedData;
  } catch (error) {
    console.error('Items: Fetch failed', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch items');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  lastFetched: null,
  statusFilter: '',
  isSparePart: false,
  isServiceItem: false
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
    invalidateCache: (state) => {
      console.log('Items: Cache invalidated');
      state.lastFetched = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItems.fulfilled, (state, action) => {
        console.log('Items: Data updated, cache timestamp:', new Date(Date.now()).toLocaleTimeString());
        state.loading = false;
        // Sort data by createdAt in descending order (newest first)
        state.data = [...action.payload].sort((a, b) => {
          const dateA = new Date(a.createdAt || a.updatedAt);
          const dateB = new Date(b.createdAt || b.updatedAt);
          return dateB - dateA;
        });
        state.lastFetched = Date.now();
      })
      .addCase(fetchItems.rejected, (state, action) => {
        console.error('Items: Fetch failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setStatusFilter, setIsSparePart, setIsServiceItem, invalidateCache } = itemSlice.actions;

export const selectItemData = (state) => state.item.data;
export const selectItemLoading = (state) => state.item.loading;
export const selectItemFilters = (state) => ({
  statusFilter: state.item.statusFilter,
  isSparePart: state.item.isSparePart,
  isServiceItem: state.item.isServiceItem
});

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
