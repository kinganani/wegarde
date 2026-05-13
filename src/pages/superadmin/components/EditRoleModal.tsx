import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ShieldAlert } from 'lucide-react';

interface Props {
    isOpen: boolean;
    user: any;
    onClose: () => void;
    onSubmit: (id: string, role: string) => Promise<void>;
}

const EditRoleModal: React.FC<Props> = ({ isOpen, user, onClose, onSubmit }) => {
    const [role, setRole] = useState('citoyen');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            setRole(user.role);
        }
    }, [user]);

    if (!isOpen || !user) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await onSubmit(user.id_citoyen, role);
        setLoading(false);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="glass-dark border border-white/10 rounded-3xl p-6 w-full max-w-sm relative shadow-2xl">
                <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-white transition-colors"><X size={20} /></button>
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl"><ShieldAlert size={24} /></div>
                    <h2 className="text-xl font-black uppercase text-white tracking-tight">Modifier Privilèges</h2>
                </div>

                <div className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{user.nom}</p>
                    <p className="text-sm font-bold text-white tracking-tight mt-1">{user.email}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Nouveau Niveau d'Habilitation</label>
                        <select value={role} onChange={e => setRole(e.target.value)} className="w-full bg-[#0c213c] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-purple-500 outline-none mt-1 transition-colors">
                            <option value="citoyen">Citoyen (Standard)</option>
                            <option value="agent">Agent d'Intervention</option>
                            <option value="admin">Administrateur</option>
                            <option value="super_admin">Super Admin</option>
                        </select>
                    </div>
                    <button type="submit" disabled={loading} className="w-full py-4 mt-6 bg-purple-500 text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-purple-600 transition-colors disabled:opacity-50">
                        {loading ? 'Application...' : 'Appliquer Habilitation'}
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default EditRoleModal;
