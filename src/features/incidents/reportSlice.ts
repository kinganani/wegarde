import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ReportState {
    id_type: number | null;
    latitude: number;
    longitude: number;
    adresse: string;
    description: string;
    images: string[];
    isAnonymous: boolean;
}

const initialState: ReportState = {
    id_type: null,
    latitude: 6.131944, // Default Lomé latitude
    longitude: 1.222778, // Default Lomé longitude
    adresse: '',
    description: '',
    images: [],
    isAnonymous: false,
};

const reportSlice = createSlice({
    name: 'report',
    initialState,
    reducers: {
        setCategory: (state, action: PayloadAction<number>) => {
            state.id_type = action.payload;
        },
        setLocation: (state, action: PayloadAction<{ latitude: number; longitude: number; adresse: string }>) => {
            state.latitude = action.payload.latitude;
            state.longitude = action.payload.longitude;
            state.adresse = action.payload.adresse;
        },
        setDescription: (state, action: PayloadAction<string>) => {
            state.description = action.payload;
        },
        addImage: (state, action: PayloadAction<string>) => {
            state.images.push(action.payload);
        },
        removeImage: (state, action: PayloadAction<number>) => {
            state.images.splice(action.payload, 1);
        },
        setAnonymity: (state, action: PayloadAction<boolean>) => {
            state.isAnonymous = action.payload;
        },
        resetReport: () => initialState,
    },
});

export const { setCategory, setLocation, setDescription, addImage, removeImage, setAnonymity, resetReport } = reportSlice.actions;
export default reportSlice.reducer;
