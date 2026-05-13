import { Router, Request } from 'express';
import { createClient } from '@supabase/supabase-js';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
const supabase = createClient(
    process.env.SUPABASE_URL || '',
    process.env.SUPABASE_SERVICE_ROLE_KEY || ''
);

interface AuthRequest extends Request {
    user?: any;
}

// Get active alerts
router.get('/active', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('alerte_preventive')
            .select('*')
            .eq('statut', 'active')
            .order('date_creation', { ascending: false });

        if (error) throw error;
        res.json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Create a new alert (Authorities only)
router.post('/', authMiddleware, async (req: AuthRequest, res) => {
    const alertData = req.body;

    try {
        // Simple check for authority role (this could be more robust)
        // For now, we assume anyone with a valid token can post if they have an authority record
        const { data: auth, error: authError } = await supabase
            .from('autorite')
            .select('id_autorite')
            .eq('email', req.user.email)
            .single();

        if (authError || !auth) {
            return res.status(403).json({ error: 'Access denied. Authority privileges required.' });
        }

        const { data, error } = await supabase
            .from('alerte_preventive')
            .insert([{
                ...alertData,
                id_autorite_createur: auth.id_autorite,
                date_creation: new Date().toISOString(),
                statut: 'active'
            }])
            .select();

        if (error) throw error;
        res.status(201).json(data[0]);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
