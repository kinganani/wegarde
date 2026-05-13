import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Signalement } from '../../types/database';
import api from '../../lib/api';

// ─── State ────────────────────────────────────────────────────────────────────

interface IncidentsState {
    items: Signalement[];
    loading: boolean;
    updating: boolean;
    error: string | null;
}

const initialState: IncidentsState = {
    items: [],
    loading: false,
    updating: false,
    error: null,
};

// ─── Thunks ───────────────────────────────────────────────────────────────────

export const fetchIncidents = createAsyncThunk(
    'incidents/fetchAll',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/incidents');
            return response.data as Signalement[];
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.error || 'Failed to fetch incidents');
        }
    }
);

export const fetchIncidentById = createAsyncThunk(
    'incidents/fetchOne',
    async (id: string, { rejectWithValue }) => {
        try {
            const response = await api.get(`/incidents/${id}`);
            return response.data as Signalement;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.error || 'Failed to fetch incident');
        }
    }
);

export const reportIncident = createAsyncThunk(
    'incidents/report',
    async (newIncident: Partial<Signalement>, { rejectWithValue }) => {
        try {
            const response = await api.post('/incidents', newIncident);
            return response.data as Signalement;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.error || 'Failed to report incident');
        }
    }
);

export const updateIncidentStatus = createAsyncThunk(
    'incidents/updateStatus',
    async ({ id, statut }: { id: number; statut: string }, { rejectWithValue }) => {
        try {
            const response = await api.patch(`/incidents/${id}/status`, { statut });
            return response.data as Signalement;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.error || 'Failed to update status');
        }
    }
);

// ─── Slice ────────────────────────────────────────────────────────────────────

const incidentsSlice = createSlice({
    name: 'incidents',
    initialState,
    reducers: {
        clearError: (state) => { state.error = null; },
    },
    extraReducers: (builder) => {
        builder
            // Fetch All
            .addCase(fetchIncidents.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(fetchIncidents.fulfilled, (state, action: PayloadAction<Signalement[]>) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchIncidents.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Fetch One
            .addCase(fetchIncidentById.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(fetchIncidentById.fulfilled, (state, action: PayloadAction<Signalement>) => {
                state.loading = false;
                const idx = state.items.findIndex(i => i.id_signalement === action.payload.id_signalement);
                if (idx !== -1) { state.items[idx] = action.payload; }
                else { state.items.push(action.payload); }
            })
            .addCase(fetchIncidentById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Report
            .addCase(reportIncident.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(reportIncident.fulfilled, (state, action: PayloadAction<Signalement>) => {
                state.loading = false;
                state.items.unshift(action.payload);
            })
            .addCase(reportIncident.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Update Status
            .addCase(updateIncidentStatus.pending, (state) => { state.updating = true; })
            .addCase(updateIncidentStatus.fulfilled, (state, action: PayloadAction<Signalement>) => {
                state.updating = false;
                const idx = state.items.findIndex(i => i.id_signalement === action.payload.id_signalement);
                if (idx !== -1) { state.items[idx] = action.payload; }
            })
            .addCase(updateIncidentStatus.rejected, (state, action) => {
                state.updating = false;
                state.error = action.payload as string;
            })
            // Vote sync
            .addMatcher(
                (action) => action.type === 'community/vote/fulfilled',
                (state, action: PayloadAction<{ id_signalement: number; newScore: number }>) => {
                    const incident = state.items.find(i => i.id_signalement === action.payload.id_signalement);
                    if (incident) { incident.score_credibilite = action.payload.newScore; }
                }
            );
    },
});

export const { clearError } = incidentsSlice.actions;
export default incidentsSlice.reducer;
