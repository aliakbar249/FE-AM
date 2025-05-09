import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getTypes } from 'services/type';

// Async thunk to fetch types data with caching
export const fetchTypes = createAsyncThunk('type/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // If we have data and it's less than 5 minutes old, return cached data
  if (state.type.data && state.type.data.length > 0 && state.type.lastFetched && (Date.now() - state.type.lastFetched < 5 * 60 * 1000)) {
    console.log('Types: Using cached data, last fetched:', new Date(state.type.lastFetched).toLocaleTimeString());
    return state.type.data;
  }

  try {
    console.log('Types: Cache miss or expired, fetching fresh data');
    const data = await getTypes();
    // Sort data by createdAt in descending order (newest first)
    const sortedData = [...data].sort((a, b) => {
      const dateA = new Date(a.createdAt || a.updatedAt);
      const dateB = new Date(b.createdAt || b.updatedAt);
      return dateB - dateA;
    });
    return sortedData;
  } catch (error) {
    console.error('Types: Fetch failed', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch types');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  lastFetched: null,
  entityFilter: [],
  statusFilter: '',
  codeFilter: [], // Array of code strings
};

const typesSlice = createSlice({
  name: 'type',
  initialState,
  reducers: {
    setEntityFilter: (state, action) => {
      state.entityFilter = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    setCodeFilter: (state, action) => {
      // Ensure we're storing just the code strings
      state.codeFilter = action.payload.map(item => item.code);
    },
    invalidateCache: (state) => {
      console.log('Types: Cache invalidated');
      state.lastFetched = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTypes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTypes.fulfilled, (state, action) => {
        console.log('Types: Data updated, cache timestamp:', new Date(Date.now()).toLocaleTimeString());
        state.loading = false;
        // Sort data by createdAt in descending order (newest first)
        state.data = [...action.payload].sort((a, b) => {
          const dateA = new Date(a.createdAt || a.updatedAt);
          const dateB = new Date(b.createdAt || b.updatedAt);
          return dateB - dateA;
        });
        state.lastFetched = Date.now();
      })
      .addCase(fetchTypes.rejected, (state, action) => {
        console.error('Types: Fetch failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setEntityFilter, setStatusFilter, setCodeFilter, invalidateCache } = typesSlice.actions;

// Selectors
export const selectTypesData = (state) => state.type.data;
export const selectTypesLoading = (state) => state.type.loading;
export const selectTypesFilters = (state) => ({
  entityFilter: state.type.entityFilter,
  statusFilter: state.type.statusFilter,
  codeFilter: state.type.codeFilter.map(code => ({ code })), // Convert back to objects for Autocomplete
});

// Add selector for filtered data
export const selectFilteredTypes = (state) => {
  const { data, entityFilter, statusFilter, codeFilter } = state.type;
  
  if (!entityFilter.length && !statusFilter && !codeFilter.length) return data;

  return data.filter((type) => {
    const matchesEntity = entityFilter.length > 0 ? entityFilter.includes(type.entity) : true;
    const matchesStatus = statusFilter ? type.status === statusFilter : true;
    const matchesCode = codeFilter.length > 0 ? codeFilter.includes(type.code) : true;
    return matchesEntity && matchesStatus && matchesCode;
  });
};

export default typesSlice.reducer;