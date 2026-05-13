import { configureStore } from '@reduxjs/toolkit';
import incidentsReducer from '../features/incidents/incidentsSlice';
import authReducer from '../features/auth/authSlice';
import reportReducer from '../features/incidents/reportSlice';
import analyticsReducer from '../features/analytics/analyticsSlice';
import communityReducer from '../features/community/communitySlice';
import alertsReducer from '../features/alerts/alertsSlice';

export const store = configureStore({
    reducer: {
        incidents: incidentsReducer,
        auth: authReducer,
        report: reportReducer,
        analytics: analyticsReducer,
        community: communityReducer,
        alerts: alertsReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
