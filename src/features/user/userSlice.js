import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getActiveUser } from 'services/user';

export const fetchUsers = createAsyncThunk('user/fetchAll', async (_, thunkAPI) => {
  const state = thunkAPI.getState();

  if (state.user.data && state.user.data.length > 0 && state.user.lastFetched && (Date.now() - state.user.lastFetched < 5 * 60 * 1000)) {
    return state.user.data;
  }

  try {
    const data = await getActiveUser();
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch users');
  }
});

const initialState = {
  data: [],
  loading: false,
  error: null,
  lastFetched: null
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    invalidateCache: (state) => {
      state.lastFetched = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.lastFetched = Date.now();
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { invalidateCache } = userSlice.actions;

// Selectors
export const selectUserData = (state) => state.user.data;
export const selectUserLoading = (state) => state.user.loading;

export default userSlice.reducer; 