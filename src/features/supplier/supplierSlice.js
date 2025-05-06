import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getSuppliers } from 'services/supplier'; // Replace with your actual API call

// Async thunk to fetch supplier data with caching
export const fetchSuppliers = createAsyncThunk('supplier/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already cached
  if (state.supplier.data.length > 0) {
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
  statusFilter: '',
  countryFilter: [],
};

const supplierSlice = createSlice({
  name: 'supplier',
  initialState,
  reducers: {
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    setCountryFilter: (state, action) => {
      state.countryFilter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuppliers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSuppliers.fulfilled, (state, action) => {
        console.log('Fetched Suppliers:', action.payload);
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchSuppliers.rejected, (state, action) => {
        console.error('Fetch Suppliers Failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setStatusFilter, setCountryFilter } = supplierSlice.actions;

// Selectors
export const selectSupplierData = (state) => state.supplier.data;
export const selectSupplierLoading = (state) => state.supplier.loading;
export const selectSupplierFilters = (state) => ({
  statusFilter: state.supplier.statusFilter,
  countryFilter: state.supplier.countryFilter,
});

// Add selector for filtered data
export const selectFilteredSuppliers = (state) => {
  const { data, statusFilter, countryFilter } = state.supplier;
  
  if (!statusFilter && countryFilter.length === 0) return data;

  const countryCodeList = countryFilter.map((item) => item.code);

  return data.filter((item) => {
    const matchesStatus = statusFilter 
      ? item.status?.toLowerCase() === statusFilter.toLowerCase() 
      : true;
    
    const matchesCountry = countryFilter.length > 0 
      ? countryCodeList.includes(item.country) 
      : true;

    return matchesStatus && matchesCountry;
  });
};

export default supplierSlice.reducer;