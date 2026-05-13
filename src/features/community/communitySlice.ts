import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../../lib/api';

interface Contributor {
    id: number;
    nom: string;
    email: string;
    count: number;
}

interface CommunityState {
    loading: boolean;
    error: string | null;
    comments: any[];
    contributors: Contributor[];
}

const initialState: CommunityState = {
    loading: false,
    error: null,
    comments: [],
    contributors: [],
};

export const voteIncident = createAsyncThunk(
    'community/vote',
    async ({ id_signalement, type_vote }: { id_signalement: number, type_vote: 'positif' | 'negatif' | 'neutre' }, { rejectWithValue }) => {
        try {
            const response = await api.post('/community/vote', { id_signalement, type_vote });
            return { id_signalement, ...response.data };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.error || 'Failed to record vote');
        }
    }
);

export const fetchComments = createAsyncThunk(
    'community/fetchComments',
    async (id_signalement: number, { rejectWithValue }) => {
        try {
            const response = await api.get(`/community/comments/${id_signalement}`);
            return response.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.error || 'Failed to fetch comments');
        }
    }
);

export const postComment = createAsyncThunk(
    'community/postComment',
    async ({ id_signalement, commentaire }: { id_signalement: number, commentaire: string }, { rejectWithValue }) => {
        try {
            const response = await api.post('/community/comments', { id_signalement, commentaire });
            return response.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.error || 'Failed to post comment');
        }
    }
);

export const fetchContributors = createAsyncThunk(
    'community/fetchContributors',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/community/contributors');
            return response.data as Contributor[];
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.error || 'Failed to fetch contributors');
        }
    }
);

const communitySlice = createSlice({
    name: 'community',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(voteIncident.pending, (state) => { state.loading = true; })
            .addCase(voteIncident.fulfilled, (state) => { state.loading = false; })
            .addCase(voteIncident.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(fetchComments.pending, (state) => { state.loading = true; })
            .addCase(fetchComments.fulfilled, (state, action) => {
                state.loading = false;
                state.comments = action.payload;
            })
            .addCase(postComment.fulfilled, (state, action) => {
                state.comments.unshift(action.payload);
            })
            .addCase(fetchContributors.pending, (state) => { state.loading = true; })
            .addCase(fetchContributors.fulfilled, (state, action: PayloadAction<Contributor[]>) => {
                state.loading = false;
                state.contributors = action.payload;
            })
            .addCase(fetchContributors.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    }
});

export default communitySlice.reducer;
