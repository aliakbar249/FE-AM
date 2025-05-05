import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getTypes } from 'services/type'; // Replace with your actual API call

// Async thunk to fetch type data
export const fetchTypes = createAsyncThunk('type/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  // Check if data is already fetched
  if (state.type.isFetched) {
    console.log('Using cached type data...');
    return state.type.data; // Return cached data
  }

  try {
    console.log('Fetching type data from API...');
    const response = await getTypes(); // API call
    return response;
  } catch (error) {
    console.error('Error fetching types:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch types');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  isFetched: false, // Cache flag
  entityFilter: [], // Added entityFilter for filters
  statusFilter: '', // Added statusFilter for filters
};

const typeSlice = createSlice({
  name: 'type',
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
      .addCase(fetchTypes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTypes.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.isFetched = true; // Mark data as fetched
      })
      .addCase(fetchTypes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setEntityFilter, setStatusFilter } = typeSlice.actions;

export const selectTypeData = (state) => state.type.data;
export const selectTypeLoading = (state) => state.type.loading;
export const selectTypeFilters = (state) => ({
  entityFilter: state.type.entityFilter,
  statusFilter: state.type.statusFilter,
}); // Added selectTypeFilters selector

export default typeSlice.reducer;