import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getTypes } from 'services/type';

// Async thunk to fetch types data with caching
export const fetchTypes = createAsyncThunk('type/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already cached
  if (state.type.data.length > 0) {
    console.log('Using cached types data...');
    return state.type.data;
  }

  try {
    console.log('Fetching types data from API...');
    const data = await getTypes();
    return data;
  } catch (error) {
    console.error('Error fetching types data:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch types');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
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
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTypes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTypes.fulfilled, (state, action) => {
        console.log('Fetched Types:', action.payload);
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchTypes.rejected, (state, action) => {
        console.error('Fetch Types Failed:', action.payload);
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setEntityFilter, setStatusFilter, setCodeFilter } = typesSlice.actions;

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