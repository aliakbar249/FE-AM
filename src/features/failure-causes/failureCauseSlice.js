import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getFailureCauses } from 'services/failureCause';

export const fetchFailureCauses = createAsyncThunk('failureCause/fetchAll', async (_, thunkAPI) => {
  try {
    const data = await getFailureCauses();
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch failure causes');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
};

const failureCauseSlice = createSlice({
  name: 'failureCause',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFailureCauses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFailureCauses.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchFailureCauses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const selectFailureCauseData = (state) => state.failureCause.data;
export const selectFailureCauseLoading = (state) => state.failureCause.loading;
export const selectFailureCauseError = (state) => state.failureCause.error;

export default failureCauseSlice.reducer; 