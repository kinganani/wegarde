import { Router } from 'express';
import { createClient } from '@supabase/supabase-js';
import { superadminAuth } from '../middleware/superadminAuth';

const router = Router();

const supabase = createClient(
    process.env.SUPABASE_URL || '',
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || ''
);

// Apply standalone password protection
router.use(superadminAuth);

// GET /api/superadmin/users - List all users
router.get('/users', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('citoyen')
            .select('*');

        if (error) throw error;
        res.status(200).json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// POST /api/superadmin/users - Create a new user
router.post('/users', async (req, res) => {
    const { email, password, name, role } = req.body;
    try {
        // Create user in Supabase Auth with role in metadata
        const { data: authData, error: authError } = await supabase.auth.admin.createUser({
            email,
            password,
            email_confirm: true,
            user_metadata: {
                full_name: name,
                role: role || 'citoyen'
            }
        });

        if (authError) throw authError;

        // Insert into the citoyen business table
        const { data: profileData, error: profileError } = await supabase
            .from('citoyen')
            .insert([{
                email,
                nom: name,
                role: role || 'citoyen',
                mot_de_passe: 'managed_by_supabase'
            }])
            .select()
            .single();

        if (profileError) throw profileError;

        res.status(201).json({ user: authData.user, profile: profileData });
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

// PATCH /api/superadmin/users/:id_citoyen/role - Update user role
router.patch('/users/:id_citoyen/role', async (req, res) => {
    const { id_citoyen } = req.params;
    const { role } = req.body;

    if (!role) {
        return res.status(400).json({ error: 'Role is required' });
    }

    try {
        // 1. Get user email to find them in Supabase Auth
        const { data: user, error: fetchError } = await supabase
            .from('citoyen')
            .select('email')
            .eq('id_citoyen', id_citoyen)
            .single();

        if (fetchError || !user) throw new Error('Utilisateur non trouvé dans la base de données');

        // 2. Find user in Supabase Auth by email
        const { data: { users }, error: listError } = await supabase.auth.admin.listUsers();
        if (listError) throw listError;

        const authUser = users.find(u => u.email === user.email);

        // 3. Update Supabase Auth metadata if user exists
        if (authUser) {
            const { error: authUpdateError } = await supabase.auth.admin.updateUserById(
                authUser.id,
                { user_metadata: { role } }
            );
            if (authUpdateError) console.error('Erreur sync Auth metadata:', authUpdateError.message);
        }

        // 4. Update the citoyen business table
        const { data, error } = await supabase
            .from('citoyen')
            .update({ role })
            .eq('id_citoyen', id_citoyen)
            .select()
            .single();

        if (error) throw error;

        res.status(200).json(data);
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE /api/superadmin/users/:id - Delete a user
router.delete('/users/:id_citoyen', async (req, res) => {
    const { id_citoyen } = req.params;

    try {
        // 1. Get user email before deletion
        const { data: user, error: fetchError } = await supabase
            .from('citoyen')
            .select('email')
            .eq('id_citoyen', id_citoyen)
            .single();

        if (fetchError || !user) throw new Error('Utilisateur non trouvé');

        // 2. Find and delete from Supabase Auth
        const { data: { users }, error: listError } = await supabase.auth.admin.listUsers();
        if (!listError) {
            const authUser = users.find(u => u.email === user.email);
            if (authUser) {
                const { error: deleteAuthError } = await supabase.auth.admin.deleteUser(authUser.id);
                if (deleteAuthError) console.error('Erreur suppression Supabase Auth:', deleteAuthError.message);
            }
        }

        // 3. Delete from the citoyen business table
        const { error: dbError } = await supabase
            .from('citoyen')
            .delete()
            .eq('id_citoyen', id_citoyen);

        if (dbError) throw dbError;

        res.status(200).json({ message: 'User deleted successfully from DB and Auth' });
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

export default router;
