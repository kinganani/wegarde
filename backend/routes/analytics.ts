import { Router } from 'express';
import { createClient } from '@supabase/supabase-js';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
const supabase = createClient(
    process.env.SUPABASE_URL || '',
    process.env.SUPABASE_SERVICE_ROLE_KEY || ''
);

// Get general stats
router.get('/stats', authMiddleware, async (req, res) => {
    try {
        // Total incidents
        const { count: total, error: err1 } = await supabase
            .from('signalement')
            .select('*', { count: 'exact', head: true });

        // Active incidents (nouveau, verifie, affecte, en_cours)
        const { count: active, error: err2 } = await supabase
            .from('signalement')
            .select('*', { count: 'exact', head: true })
            .in('statut', ['nouveau', 'verifie', 'affecte', 'en_cours']);

        // Resolved incidents
        const { count: resolved, error: err3 } = await supabase
            .from('signalement')
            .select('*', { count: 'exact', head: true })
            .eq('statut', 'resolu');

        if (err1 || err2 || err3) throw (err1 || err2 || err3);

        res.json({
            total: total || 0,
            active: active || 0,
            resolved: resolved || 0,
            resolutionRate: total ? Math.round(((resolved || 0) / total) * 100) : 0
        });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Get trends (last 7 days)
router.get('/trends', authMiddleware, async (req, res) => {
    try {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const { data, error } = await supabase
            .from('signalement')
            .select('date_heure_signalement')
            .gte('date_heure_signalement', sevenDaysAgo.toISOString());

        if (error) throw error;

        // Group by day
        const trends = Array(7).fill(0);
        const today = new Date();

        data.forEach(inc => {
            const date = new Date(inc.date_heure_signalement);
            const diffTime = Math.abs(today.getTime() - date.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            if (diffDays <= 7) {
                trends[7 - diffDays]++;
            }
        });

        res.json(trends);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
