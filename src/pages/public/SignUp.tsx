import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    User,
    Mail,
    Lock,
    ShieldCheck,
    ShieldAlert,
    ArrowRight,
    Fingerprint,
    Smartphone
} from 'lucide-react';
import Navbar from '../../components/Navbar';

import { useDispatch, useSelector } from 'react-redux';
import { signUp, clearAuthError } from '../../features/auth/authSlice';
import { RootState, AppDispatch } from '../../app/store';

const SignUp = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const { loading, error } = useSelector((state: RootState) => state.auth);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const resultAction = await dispatch(signUp(formData));
        if (signUp.fulfilled.match(resultAction)) {
            const role = resultAction.payload.role || 'citoyen';
            const proRoles = ['admin', 'agent', 'operateur', 'super_admin'];

            if (proRoles.includes(role)) {
                navigate('/pro/dashboard');
            } else {
                navigate('/citoyen/dashboard');
            }
        }
    };

    return (
        <div className="bg-[#071526] text-white min-h-screen flex flex-col font-sans transition-all overflow-hidden relative">
            {/* Aura d'arrière-plan */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-orange/5 rounded-full blur-[150px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px]"></div>
            </div>
            <Navbar />

            <main className="relative z-10 flex-1 flex items-center justify-center p-6">
                <div className="max-w-xl w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-dark border border-white/10 rounded-[3rem] p-12 shadow-3xl"
                    >
                        <div className="text-center space-y-4 mb-12">
                            <div className="flex justify-center mb-6">
                                <div className="bg-accent-orange/20 p-3 rounded-2xl border border-accent-orange/30">
                                    <Fingerprint className="text-accent-orange" size={32} />
                                </div>
                            </div>
                            <h1 className="text-4xl font-black uppercase tracking-tighter">Créer un Compte</h1>
                            <p className="text-slate-400 text-sm font-medium tracking-wide">Rejoignez la communauté WEGARD et participez à l'amélioration de votre ville.</p>
                        </div>

                        {/* Affichage des erreurs */}
                        {error && (
                            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-xs font-bold flex items-center gap-3">
                                <ShieldAlert size={16} />
                                <span>{error}</span>
                                <button onClick={() => dispatch(clearAuthError())} className="ml-auto opacity-50 hover:opacity-100">✕</button>
                            </div>
                        )}

                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div className="space-y-4">
                                <div className="relative">
                                    <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                    <input
                                        className="w-full pl-14 pr-5 h-16 rounded-2xl bg-white/5 border border-white/5 focus:border-accent-orange outline-none font-bold text-sm transition-all"
                                        placeholder="Nom complet"
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="relative">
                                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                    <input
                                        className="w-full pl-14 pr-5 h-16 rounded-2xl bg-white/5 border border-white/5 focus:border-accent-orange outline-none font-bold text-sm transition-all"
                                        placeholder="Adresse e-mail"
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                    <input
                                        className="w-full pl-14 pr-5 h-16 rounded-2xl bg-white/5 border border-white/5 focus:border-accent-orange outline-none font-bold text-sm transition-all"
                                        placeholder="Mot de passe"
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                disabled={loading}
                                className={`w-full h-16 bg-accent-orange text-white font-black uppercase tracking-widest text-sm rounded-2xl shadow-glow-orange hover:translate-y-[-5px] transition-all flex items-center justify-center gap-3 mt-8 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {loading ? 'Création en cours...' : 'Créer mon compte'} <ShieldCheck size={20} />
                            </button>
                        </form>

                        <div className="mt-10 pt-10 border-t border-white/5 flex items-center justify-center gap-4 text-xs font-bold opacity-40">
                            <Smartphone size={16} />
                            <span>Données chiffrées de bout en bout</span>
                        </div>
                    </motion.div>

                    <p className="text-center mt-8 text-sm font-medium opacity-50">
                        Déjà inscrit ? <button onClick={() => navigate('/login')} className="font-black text-accent-orange hover:underline">Se connecter</button>
                    </p>
                </div>
            </main>
        </div>
    );
};

export default SignUp;
