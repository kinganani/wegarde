import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Mail as MailIcon,
    Lock as LockIcon,
    ShieldCheck,
    Eye,
    EyeOff,
    ArrowRight,
    ShieldAlert,
    Fingerprint
} from 'lucide-react';
import Navbar from '../../components/Navbar';

import { useDispatch, useSelector } from 'react-redux';
import { login, clearAuthError } from '../../features/auth/authSlice';
import { RootState, AppDispatch } from '../../app/store';

const Login = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const { loading, error } = useSelector((state: RootState) => state.auth);

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        const resultAction = await dispatch(login({ email, password }));
        if (login.fulfilled.match(resultAction)) {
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
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-sans transition-colors duration-500 overflow-x-hidden">
            {/* Éléments d'arrière-plan dynamiques */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-accent-orange/5 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-base/5 rounded-full blur-[150px]"></div>
            </div>
            <Navbar />

            <main className="relative z-10 flex-1 flex items-center justify-center p-6 lg:p-12">
                <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Côté Présentation */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="hidden lg:flex flex-col gap-10"
                    >
                        <div className="space-y-6">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-orange/10 text-accent-orange text-[10px] font-black tracking-[0.2em] uppercase border border-accent-orange/20">
                                <ShieldAlert size={14} /> Portail Civique Sécurisé
                            </span>
                            <h2 className="text-6xl font-black leading-[0.9] tracking-tighter text-primary-base dark:text-white">
                                Protégez votre ville. <br />
                                <span className="text-accent-orange">Faites entendre</span> votre voix.
                            </h2>
                            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-lg leading-relaxed font-medium">
                                La plateforme la plus avancée pour le signalement d'incidents urbains au Togo. Transparence en temps réel, données vérifiées et confidentialité garantie.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-6 rounded-3xl glass-box border-primary-base/5 flex flex-col gap-3">
                                <div className="size-10 rounded-xl bg-primary-base/10 flex items-center justify-center text-primary-base dark:text-white">
                                    <Fingerprint size={24} />
                                </div>
                                <h3 className="font-bold text-lg leading-tight">Architecture Zéro Connaissance</h3>
                                <p className="text-xs opacity-60">Vos données vous appartiennent. Nous fournissons simplement le pont vers l'action.</p>
                            </div>
                            <div className="p-6 rounded-3xl glass-box border-primary-base/5 flex flex-col gap-3 mt-8">
                                <div className="size-10 rounded-xl bg-accent-orange/10 flex items-center justify-center text-accent-orange">
                                    <ShieldCheck size={24} />
                                </div>
                                <h3 className="font-bold text-lg leading-tight">Résolutions Vérifiées</h3>
                                <p className="text-xs opacity-60">Chaque signalement est suivi et vérifié par les agents municipaux et les citoyens.</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Côté Formulaire de Connexion */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="w-full max-w-md mx-auto"
                    >
                        <div className="glass-box border-white/20 dark:border-white/5 rounded-[2.5rem] shadow-premium p-10 backdrop-blur-3xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-accent-orange/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>

                            <div className="relative z-10 space-y-8">
                                <div className="text-center space-y-2">
                                    <h3 className="text-3xl font-black text-primary-base dark:text-white tracking-tight">Bon Retour</h3>
                                    <p className="text-sm font-medium opacity-50">Connectez-vous à votre espace citoyen</p>
                                </div>

                                <div className="space-y-4">
                                    <button className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl border bg-white/50 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 transition-all font-bold text-sm">
                                        <img className="w-5 h-5" src="https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png" alt="Google" />
                                        Continuer avec Google
                                    </button>

                                    <div className="relative flex items-center py-4">
                                        <div className="flex-grow border-t opacity-10"></div>
                                        <span className="flex-shrink mx-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Ou par E-mail</span>
                                        <div className="flex-grow border-t opacity-10"></div>
                                    </div>

                                    {/* Affichage des erreurs */}
                                    {error && (
                                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-xs font-bold flex items-center gap-3">
                                            <ShieldAlert size={16} />
                                            <span>{error}</span>
                                            <button onClick={() => dispatch(clearAuthError())} className="ml-auto opacity-50 hover:opacity-100">✕</button>
                                        </div>
                                    )}

                                    <form className="space-y-6" onSubmit={handleLogin}>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest opacity-50 ml-1">Adresse E-mail</label>
                                            <div className="relative">
                                                <MailIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-base/30 dark:text-white/30" size={18} />
                                                <input
                                                    className="w-full pl-14 pr-5 h-14 rounded-2xl bg-primary-base/5 dark:bg-white/5 border border-transparent focus:border-accent-orange focus:bg-white dark:focus:bg-white/10 transition-all outline-none font-medium"
                                                    placeholder="citoyen@wegard.tg"
                                                    type="email"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center ml-1">
                                                <label className="text-xs font-black uppercase tracking-widest opacity-50">Mot de passe</label>
                                                <button type="button" className="text-[10px] font-black text-accent-orange uppercase hover:underline">Réinitialiser</button>
                                            </div>
                                            <div className="relative">
                                                <LockIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-base/30 dark:text-white/30" size={18} />
                                                <input
                                                    className="w-full pl-14 pr-14 h-14 rounded-2xl bg-primary-base/5 dark:bg-white/5 border border-transparent focus:border-accent-orange focus:bg-white dark:focus:bg-white/10 transition-all outline-none font-medium"
                                                    placeholder="••••••••"
                                                    type={showPassword ? "text" : "password"}
                                                    value={password}
                                                    onChange={(e) => setPassword(e.target.value)}
                                                    required
                                                />
                                                <button
                                                    className="absolute right-5 top-1/2 -translate-y-1/2 text-primary-base/30 hover:text-primary-base"
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                >
                                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                                </button>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 ml-1">
                                            <input className="size-4 rounded border-primary-base/10 text-accent-orange focus:ring-accent-orange" id="remember" type="checkbox" />
                                            <label className="text-xs font-bold opacity-60 cursor-pointer" htmlFor="remember">Garder ma session active</label>
                                        </div>

                                        <button
                                            disabled={loading}
                                            className={`w-full bg-primary-base dark:bg-white text-white dark:text-primary-base font-black py-5 rounded-2xl flex items-center justify-center gap-3 hover:translate-y-[-4px] active:translate-y-0 transition-all shadow-[0_15px_30px_rgba(12,33,60,0.2)] dark:shadow-none mt-4 text-sm uppercase tracking-widest ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                            type="submit"
                                        >
                                            <ShieldCheck size={20} /> {loading ? 'Connexion...' : 'Accéder au Tableau de Bord'}
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>

                        <p className="text-center mt-8 text-sm font-medium opacity-50">
                            Nouveau sur la plateforme ? <button onClick={() => navigate('/signup')} className="font-black text-accent-orange hover:underline">Créer un compte</button>
                        </p>
                    </motion.div>
                </div>
            </main>

            {/* Pied de page Conformité */}
            <footer className="relative z-10 w-full glass-box border-t py-10 px-8">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
                    <div className="flex flex-col gap-4 max-w-xl text-center md:text-left">
                        <h4 className="text-[10px] font-black text-primary-base dark:text-white uppercase tracking-[0.3em] opacity-40">Conformité & Protection des Données</h4>
                        <p className="text-xs opacity-50 leading-relaxed font-medium">
                            Opéré sous gouvernance décentralisée. Conforme aux normes de protection des données.
                            Vos signalements sont signés numériquement pour garantir leur authenticité tout en préservant votre anonymat.
                        </p>
                    </div>
                    <div className="flex items-center gap-8 opacity-30 invert dark:invert-0">
                        <div className="flex flex-col items-center">
                            <span className="text-[10px] font-black mb-1">ISO 27001</span>
                            <div className="h-0.5 w-6 bg-current"></div>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-[10px] font-black mb-1">CONFORME RGPD</span>
                            <div className="h-0.5 w-6 bg-current"></div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Login;
