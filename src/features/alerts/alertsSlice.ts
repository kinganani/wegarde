import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../lib/api';
import { AlertePreventive } from '../../types/database';

interface AlertsState {
    activeAlerts: AlertePreventive[];
    loading: boolean;
    error: string | null;
}

const initialState: AlertsState = {
    activeAlerts: [],
    loading: false,
    error: null,
};

export const fetchActiveAlerts = createAsyncThunk(
    'alerts/fetchActive',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/alerts/active');
            return response.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.error || 'Failed to fetch alerts');
        }
    }
);

const alertsSlice = createSlice({
    name: 'alerts',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchActiveAlerts.pending, (state) => { state.loading = true; })
            .addCase(fetchActiveAlerts.fulfilled, (state, action) => {
                state.loading = false;
                state.activeAlerts = action.payload;
            })
            .addCase(fetchActiveAlerts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    }
});

export default alertsSlice.reducer;
