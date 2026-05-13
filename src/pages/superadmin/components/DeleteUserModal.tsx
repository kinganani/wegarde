import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, AlertTriangle } from 'lucide-react';

interface Props {
    isOpen: boolean;
    user: any;
    onClose: () => void;
    onSubmit: (id: string) => Promise<void>;
}

const DeleteUserModal: React.FC<Props> = ({ isOpen, user, onClose, onSubmit }) => {
    const [loading, setLoading] = useState(false);

    if (!isOpen || !user) return null;

    const handleSubmit = async () => {
        setLoading(true);
        await onSubmit(user.id_citoyen);
        setLoading(false);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="glass-dark border border-red-500/20 rounded-3xl p-6 w-full max-w-sm relative shadow-2xl">
                <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-white transition-colors"><X size={20} /></button>
                <div className="flex flex-col items-center text-center mt-4">
                    <div className="p-4 bg-red-500/10 text-red-500 rounded-2xl mb-4 border border-red-500/20 shadow-glow-red"><AlertTriangle size={32} /></div>
                    <h2 className="text-xl font-black uppercase text-white tracking-tight mb-2">Révocation d'Identité</h2>
                    <p className="text-xs text-slate-400 font-medium mb-6">
                        Êtes-vous sûr de vouloir supprimer définitivement l'utilisateur <br />
                        <span className="text-white font-bold">{user.email}</span> ?<br /><br />
                        Cette action est irréversible.
                    </p>
                </div>

                <div className="flex gap-3 mt-2">
                    <button onClick={onClose} disabled={loading} className="flex-1 py-3 bg-white/5 text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-white/10 transition-colors">
                        Annuler
                    </button>
                    <button onClick={handleSubmit} disabled={loading} className="flex-1 py-3 bg-red-500 text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-red-600 transition-colors disabled:opacity-50">
                        {loading ? '...' : 'Confirmer destruction'}
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default DeleteUserModal;
