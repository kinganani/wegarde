import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../lib/api';

interface AnalyticsState {
    stats: {
        total: number;
        active: number;
        resolved: number;
        resolutionRate: number;
    } | null;
    trends: number[];
    loading: boolean;
    error: string | null;
}

const initialState: AnalyticsState = {
    stats: null,
    trends: [],
    loading: false,
    error: null,
};

export const fetchStats = createAsyncThunk('analytics/fetchStats', async (_, { rejectWithValue }) => {
    try {
        const response = await api.get('/analytics/stats');
        return response.data;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.error || 'Failed to fetch stats');
    }
});

export const fetchTrends = createAsyncThunk('analytics/fetchTrends', async (_, { rejectWithValue }) => {
    try {
        const response = await api.get('/analytics/trends');
        return response.data;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.error || 'Failed to fetch trends');
    }
});

const analyticsSlice = createSlice({
    name: 'analytics',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchStats.pending, (state) => { state.loading = true; })
            .addCase(fetchStats.fulfilled, (state, action) => {
                state.loading = false;
                state.stats = action.payload;
            })
            .addCase(fetchStats.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(fetchTrends.fulfilled, (state, action) => {
                state.trends = action.payload;
            });
    }
});

export default analyticsSlice.reducer;
