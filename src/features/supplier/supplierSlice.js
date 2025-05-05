import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getSuppliers } from 'services/supplier'; // Replace with your actual API call

// Async thunk to fetch supplier data
export const fetchSuppliers = createAsyncThunk('supplier/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already fetched
  if (state.supplier.isFetched) {
    console.log('Using cached supplier data...');
    return state.supplier.data; // Return cached data
  }

  try {
    console.log('Fetching supplier data from API...');
    const data = await getSuppliers(); // API call
    return data;
  } catch (error) {
    console.error('Error fetching supplier data:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch suppliers');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  isFetched: false,
  countryFilter: [], // Initialize as an empty array
  statusFilter: '', // Initialize as an empty string
};

const supplierSlice = createSlice({
  name: 'supplier',
  initialState,
  reducers: {
    setCountryFilter: (state, action) => {
      state.countryFilter = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuppliers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSuppliers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.isFetched = true;
      })
      .addCase(fetchSuppliers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setCountryFilter, setStatusFilter } = supplierSlice.actions;

export const selectSupplierFilters = (state) => ({
  countryFilter: state.supplier.countryFilter,
  statusFilter: state.supplier.statusFilter,
});

export const selectSupplierData = (state) => state.supplier.data;
export const selectSupplierLoading = (state) => state.supplier.loading;

export default supplierSlice.reducer;