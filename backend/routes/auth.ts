import { Router } from 'express';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Charger les variables d'environnement au cas où
dotenv.config();

import { authMiddleware, AuthRequest } from '../middleware/authMiddleware';

const router = Router();

// Utiliser explicitement la SERVICE_ROLE_KEY pour bypasser le RLS dans le backend
const supabase = createClient(
    process.env.SUPABASE_URL || '',
    process.env.SUPABASE_SERVICE_ROLE_KEY || ''
);

if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.warn('ATTENTION: SUPABASE_SERVICE_ROLE_KEY n\'est pas définie dans le backend.');
}

// Helper: fetch profile and role from either citoyen or autorite
async function getUserProfile(email: string) {
    // Try citoyen first
    const { data: citoyen, error: citoyenError } = await supabase
        .from('citoyen')
        .select('id_citoyen, nom, role')
        .eq('email', email)
        .maybeSingle(); // maybeSingle doesn't throw if not found
    
    if (citoyen) {
        return { ...citoyen, type: 'citoyen', id: citoyen.id_citoyen, display_name: citoyen.nom };
    }

    // Try autorite if not found in citoyen
    const { data: autorite, error: autoriteError } = await supabase
        .from('autorite')
        .select('id_autorite, nom_service, role')
        .eq('email', email)
        .maybeSingle();
    
    if (autorite) {
        return { ...autorite, type: 'autorite', id: autorite.id_autorite, display_name: autorite.nom_service };
    }

    return null;
}

// Sign up
router.post('/signup', async (req, res) => {
    const { email, password, name } = req.body;
    console.log(`Tentative d'inscription pour: ${email}`);
    
    try {
        // 1. Check if user already exists in our DB tables
        const existingProfile = await getUserProfile(email);
        if (existingProfile) {
            console.log(`Utilisateur existe déjà dans la DB: ${email}`);
            return res.status(400).json({ error: 'Un compte avec cet e-mail existe déjà sur la plateforme.' });
        }

        // 2. Sign up with Supabase Auth
        const { data, error: authError } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { full_name: name } },
        });

        if (authError) {
            console.error('Erreur Supabase Auth:', authError.message);
            if (authError.message.includes('already registered')) {
                return res.status(400).json({ error: 'Cet e-mail est déjà utilisé. Essayez de vous connecter.' });
            }
            return res.status(400).json({ error: `Erreur d'authentification: ${authError.message}` });
        }

        if (!data.user) {
            return res.status(400).json({ error: 'Échec de la création du compte utilisateur.' });
        }

        console.log(`Utilisateur créé dans Supabase Auth: ${data.user.id}`);

        // 3. Create profile in 'citoyen' table
        const { error: dbError } = await supabase.from('citoyen').insert([{
            email,
            nom: name,
            role: 'citoyen',
            mot_de_passe: 'supabase_auth',
            statut: 'actif',
            score_reputation: 100
        }]);

        if (dbError) {
            console.error('Erreur insertion DB (citoyen):', dbError.message);
            // Si l'insertion échoue mais que l'utilisateur est créé dans Auth, c'est problématique.
            // On peut tenter un delete de l'utilisateur Auth pour rester cohérent (optionnel)
            return res.status(500).json({ error: `Erreur lors de la création du profil: ${dbError.message}` });
        }

        console.log(`Profil citoyen créé pour: ${email}`);

        const profile = await getUserProfile(email);
        res.status(201).json({
            user: {
                ...data.user,
                full_name: name,
                role: profile?.role || 'citoyen',
                id: profile?.id // Use the DB ID
            },
            session: data.session,
            role: profile?.role || 'citoyen',
        });
    } catch (error: any) {
        console.error('Crash lors de l\'inscription:', error);
        res.status(500).json({ error: 'Une erreur interne est survenue. Veuillez réessayer plus tard.' });
    }
});

// Login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;

        const profile = await getUserProfile(email);
        res.status(200).json({
            user: {
                ...data.user,
                full_name: profile?.display_name || data.user.user_metadata?.full_name || email,
                role: profile?.role || 'citoyen',
            },
            session: data.session,
            role: profile?.role || 'citoyen',
        });
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

// Logout
router.post('/logout', async (req, res) => {
    try {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        res.status(200).json({ message: 'Logged out successfully' });
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

// Get current user profile
router.get('/me', authMiddleware, async (req: AuthRequest, res) => {
    try {
        const profile = await getUserProfile(req.user.email);
        res.status(200).json({
            user: {
                ...req.user,
                full_name: profile?.display_name || req.user.user_metadata?.full_name || req.user.email,
                role: profile?.role || 'citoyen',
            },
            role: profile?.role || 'citoyen',
        });
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

export default router;
