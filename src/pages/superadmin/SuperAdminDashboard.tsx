import React, { useEffect, useState, useCallback } from 'react';
import { ShieldAlert, Users, Key, Activity, Edit3, Trash2, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

import CreateUserModal from './components/CreateUserModal';
import EditRoleModal from './components/EditRoleModal';
import DeleteUserModal from './components/DeleteUserModal';

interface Props {
    adminPass: string;
}

export interface UserProfile {
    id_citoyen: string;
    email: string;
    nom: string;
    role: string;
    created_at?: string;
}

const SuperAdminDashboard: React.FC<Props> = ({ adminPass }) => {
    const navigate = useNavigate();
    const [users, setUsers] = useState<UserProfile[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [createModalOpen, setCreateModalOpen] = useState(false);
    const [editRoleModalOpen, setEditRoleModalOpen] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);

    const apiUrl = (import.meta as any).env.VITE_API_URL || 'http://localhost:5000/api';

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch(`${apiUrl}/superadmin/users`, {
                headers: { 'x-superadmin-pass': adminPass }
            });
            if (!res.ok) throw new Error('Failed to fetch users');
            const data = await res.json();
            setUsers(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [adminPass, apiUrl]);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const handleCreateUser = async (data: any) => {
        const res = await fetch(`${apiUrl}/superadmin/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-superadmin-pass': adminPass },
            body: JSON.stringify(data)
        });
        if (!res.ok) {
            const e = await res.json();
            throw new Error(e.error || 'Erreur création');
        }
        fetchUsers();
    };

    const handleEditRole = async (id: string, role: string) => {
        const res = await fetch(`${apiUrl}/superadmin/users/${id}/role`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json', 'x-superadmin-pass': adminPass },
            body: JSON.stringify({ role })
        });
        if (!res.ok) {
            const e = await res.json();
            throw new Error(e.error || 'Erreur mise à jour');
        }
        fetchUsers();
    };

    const handleDeleteUser = async (id: string) => {
        const res = await fetch(`${apiUrl}/superadmin/users/${id}`, {
            method: 'DELETE',
            headers: { 'x-superadmin-pass': adminPass }
        });
        if (!res.ok) {
            const e = await res.json();
            throw new Error(e.error || 'Erreur suppression');
        }
        fetchUsers();
    };

    const openEditModal = (user: UserProfile) => {
        setSelectedUser(user);
        setEditRoleModalOpen(true);
    };

    const openDeleteModal = (user: UserProfile) => {
        setSelectedUser(user);
        setDeleteModalOpen(true);
    };

    return (
        <div className="flex h-screen w-full overflow-hidden font-sans bg-background-light dark:bg-[#071526] text-slate-900 dark:text-slate-100 transition-colors duration-700">
            <main className="flex-1 flex flex-col relative h-full transition-all duration-300">
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-10 no-scrollbar">
                    <div className="max-w-7xl mx-auto space-y-8">

                        {/* HEADER */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div className="flex items-center gap-4">
                                <button onClick={() => navigate(-1)} className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
                                    <ArrowLeft size={20} className="text-white" />
                                </button>
                                <div>
                                    <h1 className="text-3xl font-black uppercase text-white tracking-tight flex items-center gap-3">
                                        <ShieldAlert className="text-accent-orange" /> Super Admin Hub
                                    </h1>
                                    <p className="text-slate-400 font-medium text-sm mt-1">Plateforme isolée de gestion des habilitations Wegarde</p>
                                </div>
                            </div>
                            <button onClick={() => setCreateModalOpen(true)} className="px-6 py-3 bg-accent-orange text-white rounded-xl text-xs font-black uppercase tracking-widest hover:scale-105 transition-all shadow-glow-orange flex items-center gap-2">
                                <Key size={16} />
                                Nouveau Privilège
                            </button>
                        </div>

                        {/* KPI CARDS */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="glass-dark border-white/5 rounded-3xl p-6 border-b-2 border-accent-orange relative overflow-hidden group">
                                <div className="size-10 rounded-xl bg-accent-orange/10 flex items-center justify-center text-accent-orange mb-4">
                                    <Users size={20} />
                                </div>
                                <h3 className="text-3xl font-black text-white">{users.length}</h3>
                                <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mt-1">Utilisateurs Totaux</p>
                            </div>
                            <div className="glass-dark border-white/5 rounded-3xl p-6 relative overflow-hidden group">
                                <div className="size-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-4">
                                    <ShieldAlert size={20} />
                                </div>
                                <h3 className="text-3xl font-black text-white">{users.filter(u => u.role === 'admin' || u.role === 'super_admin').length}</h3>
                                <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mt-1">Administrateurs</p>
                            </div>
                            <div className="glass-dark border-white/5 rounded-3xl p-6 relative overflow-hidden group">
                                <div className="size-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-4">
                                    <Activity size={20} />
                                </div>
                                <h3 className="text-3xl font-black text-white">{users.filter(u => u.role === 'agent').length}</h3>
                                <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mt-1">Agents Connectés</p>
                            </div>
                        </div>

                        {/* USERS TABLE */}
                        <div className="glass-dark border-white/5 rounded-[2.5rem] p-8 min-h-[400px]">
                            {error && <p className="text-red-500 mb-4 font-bold">{error}</p>}
                            <h2 className="text-xl font-black text-white uppercase tracking-tight mb-8">Base de Données Identités</h2>

                            {loading ? (
                                <div className="flex justify-center items-center py-20">
                                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-accent-orange"></div>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="border-b border-white/5 text-[10px] font-black uppercase text-slate-500 tracking-widest">
                                                <th className="py-4 px-4 whitespace-nowrap">Nom</th>
                                                <th className="py-4 px-4 whitespace-nowrap">Email</th>
                                                <th className="py-4 px-4 whitespace-nowrap">Statut / Rôle</th>
                                                <th className="py-4 px-4 text-right whitespace-nowrap">Actions tactiques</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {users.map((user, idx) => (
                                                <motion.tr
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: idx * 0.05 }}
                                                    key={user.id_citoyen}
                                                    className="border-b border-white/5 hover:bg-white/5 transition-colors group"
                                                >
                                                    <td className="py-6 px-4 font-bold text-white tracking-tight">{user.nom}</td>
                                                    <td className="py-6 px-4 text-sm text-slate-400">{user.email}</td>
                                                    <td className="py-6 px-4">
                                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border
                                                            ${user.role === 'super_admin' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                                                user.role === 'admin' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' :
                                                                    user.role === 'agent' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                                                                        'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'}
                                                        `}>
                                                            {user.role}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4 text-right">
                                                        <div className="flex justify-end gap-2">
                                                            <button
                                                                onClick={() => openEditModal(user)}
                                                                title="Modifier Privilèges"
                                                                className="p-3 text-slate-500 hover:text-purple-400 hover:bg-purple-500/10 rounded-xl transition-colors border border-transparent hover:border-purple-500/20"
                                                            >
                                                                <Edit3 size={16} />
                                                            </button>
                                                            <button
                                                                onClick={() => openDeleteModal(user)}
                                                                title="Révoquer Identité"
                                                                className="p-3 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors border border-transparent hover:border-red-500/20"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </motion.tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Modals */}
                <CreateUserModal
                    isOpen={createModalOpen}
                    onClose={() => setCreateModalOpen(false)}
                    onSubmit={handleCreateUser}
                />

                <EditRoleModal
                    isOpen={editRoleModalOpen}
                    user={selectedUser}
                    onClose={() => setEditRoleModalOpen(false)}
                    onSubmit={handleEditRole}
                />

                <DeleteUserModal
                    isOpen={deleteModalOpen}
                    user={selectedUser}
                    onClose={() => setDeleteModalOpen(false)}
                    onSubmit={handleDeleteUser}
                />
            </main>
        </div>
    );
};

export default SuperAdminDashboard;
