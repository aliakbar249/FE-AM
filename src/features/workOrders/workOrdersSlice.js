import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getWorkOrders } from 'services/work-order';

// Thunk to fetch work orders
export const fetchWorkOrders = createAsyncThunk(
  'workOrders/fetchWorkOrders',
  async (_, thunkAPI) => {
    try {
      const response = await getWorkOrders();
      console.log('Fetched work orders:', response); 
      return response;
    } catch (error) {
        console.error('Fetch failed', error);
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to fetch work orders'
      );
    }
  }
);

const initialState = {
  data: [],
  isPending: false,
  error: null,
  viewType: 'list',
  viewEnum: {
    list: 'list',
    calendar: 'calendar', 
  },
};

const workOrdersSlice = createSlice({
  name: 'workOrders',
  initialState,
  reducers: {
    setViewType: (state, action) => {
      state.viewType = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkOrders.pending, (state) => {
        state.isPending = true;
        state.error = null;
      })
      .addCase(fetchWorkOrders.fulfilled, (state, action) => {
        state.data = action.payload;
        state.isPending = false;
      })
      .addCase(fetchWorkOrders.rejected, (state, action) => {
        state.isPending = false;
        state.error = action.payload;
      });
  },
});


export const selectWorkOrders = (state) => state.workOrders.data;
export const selectIsLoading = (state) => state.workOrders.isLoading;

export const { setViewType } = workOrdersSlice.actions;
export default workOrdersSlice.reducer;
