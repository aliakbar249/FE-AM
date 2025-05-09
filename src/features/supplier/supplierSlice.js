import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getSuppliers } from 'services/supplier'; // Replace with your actual API call

// Async thunk to fetch supplier data with caching
export const fetchSuppliers = createAsyncThunk('supplier/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // If we have data and it's less than 5 minutes old, return cached data
  if (state.supplier.data && state.supplier.data.length > 0 && state.supplier.lastFetched && (Date.now() - state.supplier.lastFetched < 5 * 60 * 1000)) {
    console.log('Supplier: Using cached data, last fetched:', new Date(state.supplier.lastFetched).toLocaleTimeString());
    return state.supplier.data;
  }

  try {
    console.log('Supplier: Cache miss or expired, fetching fresh data');
    const data = await getSuppliers();
    // Sort data by createdAt in descending order (newest first)
    const sortedData = [...data].sort((a, b) => {
      const dateA = new Date(a.createdAt || a.updatedAt);
      const dateB = new Date(b.createdAt || b.updatedAt);
      return dateB - dateA;
    });
    return sortedData;
  } catch (error) {
    console.error('Supplier: Fetch failed', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch suppliers');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  lastFetched: null,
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
    invalidateCache: (state) => {
      console.log('Supplier: Cache invalidated');
      state.lastFetched = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuppliers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSuppliers.fulfilled, (state, action) => {
        console.log('Supplier: Data updated, cache timestamp:', new Date(Date.now()).toLocaleTimeString());
        state.loading = false;
        // Sort data by createdAt in descending order (newest first)
        state.data = [...action.payload].sort((a, b) => {
          const dateA = new Date(a.createdAt || a.updatedAt);
          const dateB = new Date(b.createdAt || b.updatedAt);
          return dateB - dateA;
        });
        state.lastFetched = Date.now();
      })
      .addCase(fetchSuppliers.rejected, (state, action) => {
        console.error('Supplier: Fetch failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setStatusFilter, setCountryFilter, invalidateCache } = supplierSlice.actions;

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