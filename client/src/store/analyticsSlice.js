import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { analyticsService } from '../services/api.js';

export const fetchAnalytics = createAsyncThunk(
  'analytics/fetch',
  async (range, { rejectWithValue }) => {
    try {
      const { data } = await analyticsService.get(range);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Unable to load analytics');
    }
  }
);

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState: {
    range: '30d',
    data: null,
    status: 'idle',
    fetching: false,
    error: null,
  },
  reducers: {
    setRange(state, { payload }) {
      state.range = payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalytics.pending, (state) => {
        state.fetching = true;
        if (!state.data) state.status = 'loading';
      })
      .addCase(fetchAnalytics.fulfilled, (state, { payload, meta }) => {
        if (meta.arg !== state.range) return;
        state.fetching = false;
        state.status = 'ready';
        state.error = null;
        state.data = payload;
      })
      .addCase(fetchAnalytics.rejected, (state, { payload }) => {
        state.fetching = false;
        state.error = payload || 'Unable to load analytics';
        if (!state.data) state.status = 'failed';
      });
  },
});

export const { setRange } = analyticsSlice.actions;
export default analyticsSlice.reducer;
