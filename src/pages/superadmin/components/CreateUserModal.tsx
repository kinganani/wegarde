import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, UserPlus } from 'lucide-react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => Promise<void>;
}

const CreateUserModal: React.FC<Props> = ({ isOpen, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'citoyen' });
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await onSubmit(formData);
        setLoading(false);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="glass-dark border border-white/10 rounded-3xl p-6 w-full max-w-md relative shadow-2xl">
                <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-white transition-colors"><X size={20} /></button>
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-accent-orange/10 text-accent-orange rounded-xl"><UserPlus size={24} /></div>
                    <h2 className="text-xl font-black uppercase text-white tracking-tight">Nouvelle Identité</h2>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Nom Complet</label>
                        <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-accent-orange outline-none mt-1 transition-colors" />
                    </div>
                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Email</label>
                        <input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-accent-orange outline-none mt-1 transition-colors" />
                    </div>
                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Mot de Passe Provisoire</label>
                        <input type="password" required value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-accent-orange outline-none mt-1 transition-colors" />
                    </div>
                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Niveau d'Habilitation</label>
                        <select value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })} className="w-full bg-[#0c213c] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-accent-orange outline-none mt-1 transition-colors">
                            <option value="citoyen">Citoyen (Standard)</option>
                            <option value="agent">Agent d'Intervention</option>
                            <option value="admin">Administrateur</option>
                            <option value="super_admin">Super Admin</option>
                        </select>
                    </div>
                    <button type="submit" disabled={loading} className="w-full py-4 mt-6 bg-accent-orange text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-orange-600 transition-colors disabled:opacity-50">
                        {loading ? 'Création en cours...' : 'Générer Identité'}
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default CreateUserModal;
