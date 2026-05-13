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

// Post a vote or update existing one
router.post('/vote', authMiddleware, async (req: AuthRequest, res) => {
    const { id_signalement, type_vote } = req.body;

    if (!id_signalement || !type_vote) {
        return res.status(400).json({ error: 'Missing signalement ID or vote type' });
    }

    try {
        // 1. Get Citoyen ID
        const { data: citoyen, error: citoyenError } = await supabase
            .from('citoyen')
            .select('id_citoyen')
            .eq('email', req.user.email)
            .single();

        if (citoyenError || !citoyen) {
            return res.status(404).json({ error: 'Citoyen profile not found' });
        }

        // 2. Upsert vote in reputation table
        const { data: existingVote, error: fetchError } = await supabase
            .from('reputation')
            .select('*')
            .eq('id_signalement', id_signalement)
            .eq('id_citoyen', citoyen.id_citoyen)
            .single();

        if (fetchError && fetchError.code !== 'PGRST116') throw fetchError;

        if (existingVote) {
            const { error: updateError } = await supabase
                .from('reputation')
                .update({ type_vote, date_vote: new Date().toISOString() })
                .eq('id_reputation', existingVote.id_reputation);
            if (updateError) throw updateError;
        } else {
            const { error: insertError } = await supabase
                .from('reputation')
                .insert([{
                    id_signalement,
                    id_citoyen: citoyen.id_citoyen,
                    type_vote,
                    date_vote: new Date().toISOString()
                }]);
            if (insertError) throw insertError;
        }

        // 3. Recalculate credit score for the signalement
        const { data: votes, error: votesError } = await supabase
            .from('reputation')
            .select('type_vote')
            .eq('id_signalement', id_signalement);

        if (votesError) throw votesError;

        const score = votes.reduce((acc, v) => {
            if (v.type_vote === 'positif') return acc + 1;
            if (v.type_vote === 'negatif') return acc - 1;
            return acc;
        }, 0);

        const { error: updateSignalementError } = await supabase
            .from('signalement')
            .update({ score_credibilite: score })
            .eq('id_signalement', id_signalement);

        if (updateSignalementError) throw updateSignalementError;

        res.json({ message: 'Vote recorded', newScore: score });

    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Get comments for an incident
router.get('/comments/:id_signalement', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('reputation')
            .select(`
                id_reputation,
                commentaire,
                date_vote,
                citoyen (nom)
            `)
            .eq('id_signalement', req.params.id_signalement)
            .not('commentaire', 'is', null)
            .order('date_vote', { ascending: false });

        if (error) throw error;
        res.json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Post a comment (reusing the reputation table if appropriate, or a separate one if it exists)
// Note: The schema has "commentaire" in the "reputation" table.
router.post('/comments', authMiddleware, async (req: AuthRequest, res) => {
    const { id_signalement, commentaire } = req.body;

    if (!id_signalement || !commentaire) {
        return res.status(400).json({ error: 'Missing signalement ID or comment text' });
    }

    try {
        // Get Citoyen ID
        const { data: citoyen, error: citoyenError } = await supabase
            .from('citoyen')
            .select('id_citoyen')
            .eq('email', req.user.email)
            .single();

        if (citoyenError || !citoyen) return res.status(404).json({ error: 'Citoyen not found' });

        // Upsert comment (neutre vote if not specified)
        const { data, error } = await supabase
            .from('reputation')
            .insert([{
                id_signalement,
                id_citoyen: citoyen.id_citoyen,
                commentaire,
                type_vote: 'neutre',
                date_vote: new Date().toISOString()
            }])
            .select();

        if (error) throw error;
        res.json(data[0]);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Get leaderboard – top contributors by number of signalements
router.get('/contributors', async (_req, res) => {
    try {
        const { data, error } = await supabase
            .from('citoyen')
            .select('id_citoyen, nom, email, signalement(count)');

        if (error) throw error;

        // Sort by signalement count descending
        const sorted = (data || [])
            .map((c: any) => ({
                id: c.id_citoyen,
                nom: c.nom,
                email: c.email,
                count: Array.isArray(c.signalement) ? c.signalement.length : 0
            }))
            .sort((a: any, b: any) => b.count - a.count)
            .slice(0, 10);

        res.json(sorted);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
