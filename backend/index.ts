import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth';
import incidentRoutes from './routes/incidents';
import analyticsRoutes from './routes/analytics';
import communityRoutes from './routes/community';
import alertRoutes from './routes/alerts';
import superadminRoutes from './routes/superadmin';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/incidents', incidentRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/superadmin', superadminRoutes);

// Trigger reload for environment variables
app.get('/', (req, res) => {
    res.send('Wegarde Backend API is running...');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
