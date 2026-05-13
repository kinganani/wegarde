import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, KeyRound, ArrowRight, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Props {
    onSuccess: (password: string) => void;
}

const SuperAdminGateway: React.FC<Props> = ({ onSuccess }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // Validate password against backend route immediately to check if correct
            const apiUrl = (import.meta as any).env.VITE_API_URL || 'http://localhost:5000/api';
            const res = await fetch(`${apiUrl}/superadmin/users`, {
                headers: {
                    'x-superadmin-pass': password,
                },
            });

            if (!res.ok) {
                throw new Error('Code d\'accès invalide.');
            }

            // Validated
            onSuccess(password);
        } catch (err: any) {
            setError(err.message || 'Une erreur est survenue.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#071526] flex items-center justify-center relative overflow-hidden font-sans">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,107,0,0.05)_0%,transparent_70%)]"></div>

            <button
                onClick={() => navigate(-1)}
                className="absolute top-6 left-6 flex items-center gap-2 text-slate-500 hover:text-white transition-colors uppercase tracking-widest text-[10px] font-black z-10"
            >
                <ArrowLeft size={14} /> Retour
            </button>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="z-10 w-full max-w-md p-8 glass-dark border border-white/10 rounded-[2.5rem] shadow-2xl relative"
            >
                <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                    <div className="size-20 bg-[#071526] border border-white/10 rounded-3xl flex items-center justify-center text-accent-orange shadow-glow-orange">
                        <ShieldAlert size={32} />
                    </div>
                </div>

                <div className="mt-8 text-center mb-8">
                    <h1 className="text-2xl font-black uppercase text-white tracking-tight">Accès Sécurisé</h1>
                    <p className="text-xs text-slate-400 mt-2 font-medium tracking-widest uppercase">Portail Super Administrateur</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                                <KeyRound size={18} />
                            </div>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Code d'autorisation (ex. togo1960@ind)"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-slate-600 focus:border-accent-orange focus:ring-1 focus:ring-accent-orange outline-none transition-all"
                            />
                        </div>
                        {error && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest mt-3 text-center animate-pulse">{error}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={loading || !password}
                        className="w-full py-4 bg-accent-orange text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-orange-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2 group shadow-glow-orange"
                    >
                        {loading ? 'Vérification...' : 'Déverrouiller Base'}
                        {!loading && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default SuperAdminGateway;
