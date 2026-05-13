import { Router } from 'express';
import { createClient } from '@supabase/supabase-js';
import { authMiddleware, AuthRequest } from '../middleware/authMiddleware';

const router = Router();
const supabase = createClient(
    process.env.SUPABASE_URL || '',
    process.env.SUPABASE_SERVICE_ROLE_KEY || ''
);

// Get all incident types
router.get('/types', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('type_incident')
            .select('*');

        if (error) throw error;
        res.json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Get all incidents with related data
router.get('/', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('signalement')
            .select(`
                *,
                type_incident(*),
                preuve(*),
                historique_statut(*)
            `)
            .order('date_heure_signalement', { ascending: false });

        if (error) throw error;
        res.json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Get a single incident with all related data
router.get('/:id', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('signalement')
            .select(`
                *,
                type_incident(*),
                preuve(*),
                historique_statut(*)
            `)
            .eq('id_signalement', req.params.id)
            .single();

        if (error) throw error;
        if (!data) return res.status(404).json({ error: 'Incident not found' });
        res.json(data);
    } catch (error: any) {
        res.status(404).json({ error: 'Incident not found' });
    }
});

// Create an incident (Protected)
router.post('/', authMiddleware, async (req: AuthRequest, res) => {
    const incidentData = req.body;
    try {
        // 1. Get the citizen ID from the logged-in user's email
        const { data: citoyen, error: citoyenError } = await supabase
            .from('citoyen')
            .select('id_citoyen')
            .eq('email', req.user.email)
            .single();

        if (citoyenError || !citoyen) {
            return res.status(404).json({ error: 'Citoyen profile not found' });
        }

        // 2. Insert the incident
        const { data, error } = await supabase
            .from('signalement')
            .insert([{
                ...incidentData,
                id_citoyen: citoyen.id_citoyen,
                date_heure_signalement: new Date().toISOString(),
                date_derniere_maj: new Date().toISOString()
            }])
            .select();

        if (error) throw error;
        res.status(201).json(data[0]);
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

// Update incident status with automatic history logging
router.patch('/:id/status', authMiddleware, async (req: AuthRequest, res) => {
    const { id } = req.params;
    const { statut, commentaire } = req.body;
    
    if (!statut) return res.status(400).json({ error: 'Status is required' });

    try {
        // 1. Get current incident to know the old status
        const { data: currentIncident, error: fetchError } = await supabase
            .from('signalement')
            .select('statut')
            .eq('id_signalement', id)
            .single();

        if (fetchError || !currentIncident) {
            return res.status(404).json({ error: 'Incident not found' });
        }

        // 2. Get authority ID from logged-in user
        const { data: autorite, error: authError } = await supabase
            .from('autorite')
            .select('id_autorite')
            .eq('email', req.user.email)
            .single();

        // 3. Update the status
        const { data: updatedIncident, error: updateError } = await supabase
            .from('signalement')
            .update({ 
                statut,
                date_derniere_maj: new Date().toISOString()
            })
            .eq('id_signalement', id)
            .select();

        if (updateError) throw updateError;

        // 4. Log to history
        await supabase
            .from('historique_statut')
            .insert([{
                id_signalement: id,
                ancien_statut: currentIncident.statut,
                nouveau_statut: statut,
                id_autorite: autorite?.id_autorite || null,
                commentaire: commentaire || `Statut mis à jour vers ${statut}`,
                date_changement: new Date().toISOString()
            }]);

        res.json(updatedIncident[0]);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
