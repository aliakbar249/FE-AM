import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getReceipts } from 'services/receipt'; // Replace with your actual API call

// Async thunk to fetch receipt data with caching
export const fetchReceipts = createAsyncThunk('receipt/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already cached
  if (state.receipt.data.length > 0) {
    console.log('Using cached receipt data...');
    return state.receipt.data; // Return cached data
  }

  try {
    console.log('Fetching receipt data from API...');
    const data = await getReceipts(); // API call
    // Sort data by createdAt in descending order (newest first)
    const sortedData = [...data].sort((a, b) => {
      const dateA = new Date(a.createdAt || a.updatedAt);
      const dateB = new Date(b.createdAt || b.updatedAt);
      return dateB - dateA;
    });
    return sortedData;
  } catch (error) {
    console.error('Error fetching receipt data:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch receipts');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  totalStockFilter: '' // For quantity range filtering
};

const receiptSlice = createSlice({
  name: 'receipt',
  initialState,
  reducers: {
    setTotalStockFilter: (state, action) => {
      state.totalStockFilter = action.payload;
    },
    invalidateCache: (state) => {
      console.log('Receipts: Cache invalidated');
      state.data = [];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReceipts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReceipts.fulfilled, (state, action) => {
        console.log('Fetched Receipts:', action.payload);
        state.loading = false;
        // Sort data by createdAt in descending order (newest first)
        state.data = [...action.payload].sort((a, b) => {
          const dateA = new Date(a.createdAt || a.updatedAt);
          const dateB = new Date(b.createdAt || b.updatedAt);
          return dateB - dateA;
        });
      })
      .addCase(fetchReceipts.rejected, (state, action) => {
        console.error('Fetch Receipts Failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setTotalStockFilter, invalidateCache } = receiptSlice.actions;

// Selectors
export const selectReceiptData = (state) => state.receipt.data;
export const selectReceiptLoading = (state) => state.receipt.loading;
export const selectReceiptFilters = (state) => ({
  totalStockFilter: state.receipt.totalStockFilter
});

// Add selector for filtered data
export const selectFilteredReceipts = (state) => {
  const { data, totalStockFilter } = state.receipt;

  if (!totalStockFilter) return data;

  // Handle exact quantity filter
  if (totalStockFilter.startsWith('exact-')) {
    const exactQuantity = parseInt(totalStockFilter.split('-')[1]);
    return data.filter((item) => {
      const quantity = parseInt(item.totalQuantity);
      return quantity === exactQuantity;
    });
  }

  // Handle range filters
  if (totalStockFilter === '100+') {
    return data.filter((item) => parseInt(item.totalQuantity) > 100);
  }

  const [min, max] = totalStockFilter.split('-').map(Number);
  return data.filter((item) => {
    const quantity = parseInt(item.totalQuantity);
    return quantity >= min && quantity <= max;
  });
};

export default receiptSlice.reducer;
