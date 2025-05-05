import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getReceipts } from 'services/receipt'; // Replace with your actual API call

// Async thunk to fetch receipt data
export const fetchReceipts = createAsyncThunk('receipt/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already fetched
  if (state.receipt.isFetched) {
    console.log('Using cached receipt data...');
    return state.receipt.data; // Return cached data
  }

  try {
    console.log('Fetching receipt data from API...');
    const response = await getReceipts(); // API call
    return response;
  } catch (error) {
    console.error('Error fetching receipts:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch receipts');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  isFetched: false, // Cache flag
  entityFilter: '',
  statusFilter: '',
};

const receiptSlice = createSlice({
  name: 'receipt',
  initialState,
  reducers: {
    setEntityFilter: (state, action) => {
      state.entityFilter = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReceipts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReceipts.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.isFetched = true; // Mark data as fetched
      })
      .addCase(fetchReceipts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setEntityFilter, setStatusFilter } = receiptSlice.actions;

export const selectReceiptData = (state) => state.receipt.data;
export const selectReceiptLoading = (state) => state.receipt.loading;
export const selectReceiptFilters = (state) => ({
  entityFilter: state.receipt.entityFilter,
  statusFilter: state.receipt.statusFilter,
});

export default receiptSlice.reducer;