import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getActiveTypes } from 'services/type';
import { getActiveSafties } from 'services/safety';
import { getActiveLocations } from 'services/location';
import { getActiveMeters } from 'services/meter';
import { getActiveUnits } from 'services/measurement-unit';

const persistIsFetched = (key, value) => {
  localStorage.setItem(`filterOptions_${key}_isFetched`, JSON.stringify(value));
};

const getPersistedIsFetched = (key) => {
  const value = localStorage.getItem(`filterOptions_${key}_isFetched`);
  return value ? JSON.parse(value) : false;
};

export const fetchTypeOptions = createAsyncThunk('filterOptions/fetchTypes', async (_, thunkAPI) => {
  const state = thunkAPI.getState();
  if (state.filterOptions.types.isFetched && state.filterOptions.types.data.length > 0) {
    return state.filterOptions.types.data;
  }

  try {
    const data = await getActiveTypes();
    return data;
  } catch (error) {
    console.error('Error fetching type options:', error);
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch type options');
  }
});

export const fetchSafetyOptions = createAsyncThunk('filterOptions/fetchSafety', async (_, thunkAPI) => {
  const state = thunkAPI.getState();
  if (state.filterOptions.safety.isFetched && state.filterOptions.safety.data.length > 0) {
    return state.filterOptions.safety.data;
  }

  try {
    const data = await getActiveSafties();
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch safety options');
  }
});

export const fetchLocationOptions = createAsyncThunk('filterOptions/fetchLocations', async (_, thunkAPI) => {
  const state = thunkAPI.getState();
  if (state.filterOptions.locations.isFetched && state.filterOptions.locations.data.length > 0) {
    return state.filterOptions.locations.data;
  }

  try {
    const data = await getActiveLocations();
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch location options');
  }
});

export const fetchMeterOptions = createAsyncThunk('filterOptions/fetchMeters', async (_, thunkAPI) => {
  const state = thunkAPI.getState();
  if (state.filterOptions.meters.isFetched && state.filterOptions.meters.data.length > 0) {
    return state.filterOptions.meters.data;
  }

  try {
    const data = await getActiveMeters();
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch meter options');
  }
});

export const fetchUnitOptions = createAsyncThunk('filterOptions/fetchUnits', async (_, thunkAPI) => {
  const state = thunkAPI.getState();
  if (state.filterOptions.units.isFetched && state.filterOptions.units.data.length > 0) {
    return state.filterOptions.units.data;
  }

  try {
    const data = await getActiveUnits();
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch unit options');
  }
});

const initialState = {
  types: {
    data: [],
    loading: false,
    error: null,
    isFetched: getPersistedIsFetched('types')
  },
  safety: {
    data: [],
    loading: false,
    error: null,
    isFetched: getPersistedIsFetched('safety')
  },
  locations: {
    data: [],
    loading: false,
    error: null,
    isFetched: getPersistedIsFetched('locations')
  },
  meters: {
    data: [],
    loading: false,
    error: null,
    isFetched: getPersistedIsFetched('meters')
  },
  units: {
    data: [],
    loading: false,
    error: null,
    isFetched: getPersistedIsFetched('units')
  }
};

const filterOptionsSlice = createSlice({
  name: 'filterOptions',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Types
    builder
      .addCase(fetchTypeOptions.pending, (state) => {
        state.types.loading = true;
        state.types.error = null;
      })
      .addCase(fetchTypeOptions.fulfilled, (state, action) => {
        state.types.loading = false;
        state.types.data = action.payload;
        state.types.isFetched = true;
        persistIsFetched('types', true);
      })
      .addCase(fetchTypeOptions.rejected, (state, action) => {
        state.types.loading = false;
        state.types.error = action.payload;
      });

    // Safety
    builder
      .addCase(fetchSafetyOptions.pending, (state) => {
        state.safety.loading = true;
        state.safety.error = null;
      })
      .addCase(fetchSafetyOptions.fulfilled, (state, action) => {
        state.safety.loading = false;
        state.safety.data = action.payload;
        state.safety.isFetched = true;
        persistIsFetched('safety', true);
      })
      .addCase(fetchSafetyOptions.rejected, (state, action) => {
        state.safety.loading = false;
        state.safety.error = action.payload;
      });

    // Locations
    builder
      .addCase(fetchLocationOptions.pending, (state) => {
        state.locations.loading = true;
        state.locations.error = null;
      })
      .addCase(fetchLocationOptions.fulfilled, (state, action) => {
        state.locations.loading = false;
        state.locations.data = action.payload;
        state.locations.isFetched = true;
        persistIsFetched('locations', true);
      })
      .addCase(fetchLocationOptions.rejected, (state, action) => {
        state.locations.loading = false;
        state.locations.error = action.payload;
      });

    // Meters
    builder
      .addCase(fetchMeterOptions.pending, (state) => {
        state.meters.loading = true;
        state.meters.error = null;
      })
      .addCase(fetchMeterOptions.fulfilled, (state, action) => {
        state.meters.loading = false;
        state.meters.data = action.payload;
        state.meters.isFetched = true;
        persistIsFetched('meters', true);
      })
      .addCase(fetchMeterOptions.rejected, (state, action) => {
        state.meters.loading = false;
        state.meters.error = action.payload;
      });

    // Units
    builder
      .addCase(fetchUnitOptions.pending, (state) => {
        state.units.loading = true;
        state.units.error = null;
      })
      .addCase(fetchUnitOptions.fulfilled, (state, action) => {
        state.units.loading = false;
        state.units.data = action.payload;
        state.units.isFetched = true;
        persistIsFetched('units', true);
      })
      .addCase(fetchUnitOptions.rejected, (state, action) => {
        state.units.loading = false;
        state.units.error = action.payload;
      });
  }
});

export const selectTypeOptions = (state) => state.filterOptions.types;
export const selectSafetyOptions = (state) => state.filterOptions.safety;
export const selectLocationOptions = (state) => state.filterOptions.locations;
export const selectMeterOptions = (state) => state.filterOptions.meters;
export const selectUnitOptions = (state) => state.filterOptions.units;

export default filterOptionsSlice.reducer; 