// preventiveMaintenanceSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getPreventiveMaintenance } from 'services/pm';

export const fetchPreventiveMaintenance = createAsyncThunk(
  'preventiveMaintenance/fetchAll',
  async (_, thunkAPI) => {
    try {
      const data = await getPreventiveMaintenance();
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch data');
    }
  }
);

const preventiveMaintenanceSlice = createSlice({
  name: 'preventiveMaintenance',
  initialState: {
    data: [],
    loading: false,
    loaded: false,
    error: null,
  },
  reducers: {
    resetPreventiveMaintenance: (state) => {
      state.data = [];
      state.loading = false;
      state.loaded = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPreventiveMaintenance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPreventiveMaintenance.fulfilled, (state, action) => {
        state.loading = false;
        state.loaded = true;
        state.data = action.payload;
      })
      .addCase(fetchPreventiveMaintenance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to load preventive maintenance data';
      });
  },
});

// Export actions and selectors
export const { resetPreventiveMaintenance } = preventiveMaintenanceSlice.actions;

export const selectPreventiveMaintenanceLoaded = (state) =>
  state.preventiveMaintenance.loaded;

export default preventiveMaintenanceSlice.reducer;
