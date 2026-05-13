import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../../lib/api';

// ─── Types ────────────────────────────────────────────────────────────────────

interface User {
    id: string;
    email: string;
    full_name?: string;
    role?: string; // 'citoyen' | 'agent' | 'admin'
}

interface AuthState {
    user: User | null;
    session: any | null;
    role: string | null;
    loading: boolean;
    error: string | null;
}

const initialState: AuthState = {
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    session: JSON.parse(localStorage.getItem('session') || 'null'),
    role: localStorage.getItem('role') || null,
    loading: false,
    error: null,
};

// ─── Thunks ───────────────────────────────────────────────────────────────────

export const signUp = createAsyncThunk(
    'auth/signup',
    async (userData: { email: string; password: string; name: string }, { rejectWithValue }) => {
        try {
            const response = await api.post('/auth/signup', userData);
            return response.data;
        } catch (error: any) {
            console.error('Signup thunk error:', error.response?.data || error.message);
            return rejectWithValue(error.response?.data?.error || 'Signup failed');
        }
    }
);

export const login = createAsyncThunk(
    'auth/login',
    async (credentials: { email: string; password: string }, { rejectWithValue }) => {
        try {
            const response = await api.post('/auth/login', credentials);
            return response.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.error || 'Login failed');
        }
    }
);

export const logout = createAsyncThunk(
    'auth/logout',
    async (_, { rejectWithValue }) => {
        try {
            await api.post('/auth/logout');
            return null;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.error || 'Logout failed');
        }
    }
);

export const verifySession = createAsyncThunk(
    'auth/verifySession',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/auth/me');
            return response.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.error || 'Verification failed');
        }
    }
);

// ─── Slice ────────────────────────────────────────────────────────────────────

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        clearAuthError: (state) => { state.error = null; },
    },
    extraReducers: (builder) => {
        builder
            // SignUp
            .addCase(signUp.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(signUp.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.session = action.payload.session;
                state.role = action.payload.role || 'citoyen';
                localStorage.setItem('user', JSON.stringify(action.payload.user));
                localStorage.setItem('session', JSON.stringify(action.payload.session));
                localStorage.setItem('role', state.role!);
            })
            .addCase(signUp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Login
            .addCase(login.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.session = action.payload.session;
                state.role = action.payload.role || 'citoyen';
                localStorage.setItem('user', JSON.stringify(action.payload.user));
                localStorage.setItem('session', JSON.stringify(action.payload.session));
                localStorage.setItem('role', state.role!);
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Logout
            .addCase(logout.fulfilled, (state) => {
                state.user = null;
                state.session = null;
                state.role = null;
                localStorage.removeItem('user');
                localStorage.removeItem('session');
                localStorage.removeItem('role');
            })
            // Verify Session
            .addCase(verifySession.fulfilled, (state, action) => {
                state.user = action.payload.user;
                state.role = action.payload.role;
                localStorage.setItem('user', JSON.stringify(action.payload.user));
                localStorage.setItem('role', action.payload.role);
            })
            .addCase(verifySession.rejected, (state) => {
                // Si la vérification échoue, on peut log out l'utilisateur (optionnel) ou juste ignorer.
                // state.user = null;
                // state.session = null;
                // state.role = null;
            });
    },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
