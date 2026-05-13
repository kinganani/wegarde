import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Bell, MapPin, Clock, AlertTriangle, CheckCircle2, Plus,
    ThumbsUp, MessageSquare, LogOut, User, Activity, ShieldCheck,
    ChevronRight, Loader2, RefreshCw
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../app/store';
import { fetchIncidents, updateIncidentStatus } from '../../features/incidents/incidentsSlice';
import { logout } from '../../features/auth/authSlice';

const STATUS_STYLE: Record<string, string> = {
    nouveau: 'text-accent-orange bg-accent-orange/10 border-accent-orange/30',
    en_cours: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    resolu: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    rejete: 'text-red-400 bg-red-500/10 border-red-500/30',
};

const STATUS_LABEL: Record<string, string> = {
    nouveau: 'Nouveau', en_cours: 'En Cours', resolu: 'Résolu', rejete: 'Rejeté',
};

const CitoyenDashboard = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const { user } = useSelector((state: RootState) => state.auth);
    const { items: incidents, loading, updating } = useSelector((state: RootState) => state.incidents);

    const [activeTab, setActiveTab] = useState<'mes' | 'quartier'>('mes');
    const [updatingId, setUpdatingId] = useState<number | null>(null);

    React.useEffect(() => {
        if (incidents.length === 0) dispatch(fetchIncidents());
    }, [dispatch, incidents.length]);

    const handleLogout = async () => {
        await dispatch(logout());
        navigate('/login');
    };

    // Filter incidents reported by the logged-in user
    const mesIncidents = incidents.filter(i => {
        // Match the incident's creator with the current logged-in user
        return i.id_citoyen === user?.id;
    });

    const quartierIncidents = incidents;
    const displayed = activeTab === 'mes' ? mesIncidents : quartierIncidents;

    const myResolved = mesIncidents.filter(i => i.statut === 'resolu').length;
    const myActive = mesIncidents.filter(i => i.statut !== 'resolu').length;
    const myTotal = mesIncidents.length;

    return (
        <div className="bg-[#071526] min-h-screen text-white font-sans overflow-x-hidden">
            {/* Background Glow */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-5%] w-[50%] h-[50%] bg-accent-orange/5 rounded-full blur-[150px]" />
                <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px]" />
            </div>

            {/* Top Navbar */}
            <header className="relative z-10 border-b border-white/5 bg-[#071526]/80 backdrop-blur-xl sticky top-0">
                <div className="max-w-5xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="size-8 rounded-xl bg-accent-orange flex items-center justify-center">
                            <ShieldCheck size={16} className="text-white" />
                        </div>
                        <span className="font-black uppercase tracking-tighter text-lg">WeGarde</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate('/report/step1')}
                            className="flex items-center gap-2 h-9 px-4 bg-accent-orange rounded-xl text-[10px] font-black uppercase tracking-wider text-white hover:shadow-glow-orange transition-all"
                        >
                            <Plus size={14} /> Signaler
                        </button>
                        <button
                            onClick={handleLogout}
                            className="size-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-red-400 hover:border-red-500/30 transition-all"
                        >
                            <LogOut size={16} />
                        </button>
                    </div>
                </div>
            </header>

            <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 py-10 space-y-10">

                {/* Welcome Section */}
                <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-accent-orange mb-1">Tableau de Bord Citoyen</p>
                        <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tightest leading-none bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                            Bienvenue,<br />
                            <span className="text-white">{user?.full_name?.split(' ')[0] || 'Citoyen'}</span>
                        </h1>
                    </div>
                    <div className="glass-dark border border-white/10 rounded-2xl px-5 py-3 flex items-center gap-3">
                        <div className="size-9 rounded-xl bg-accent-orange/10 border border-accent-orange/20 flex items-center justify-center">
                            <User size={16} className="text-accent-orange" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400">{user?.email}</p>
                            <p className="text-[10px] font-black text-accent-orange uppercase">Citoyen Actif</p>
                        </div>
                    </div>
                </section>

                {/* KPI Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                        { label: 'Signalements', value: myTotal, color: 'text-white', bg: 'bg-white/5' },
                        { label: 'En Cours', value: myActive, color: 'text-accent-orange', bg: 'bg-accent-orange/5' },
                        { label: 'Résolus', value: myResolved, color: 'text-emerald-400', bg: 'bg-emerald-500/5' },
                        { label: 'Taux', value: myTotal > 0 ? `${Math.round((myResolved / myTotal) * 100)}%` : '0%', color: 'text-blue-400', bg: 'bg-blue-500/5' },
                    ].map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className={`${s.bg} border border-white/5 rounded-3xl p-5 text-center`}
                        >
                            <div className={`text-3xl font-black mb-1 ${s.color}`}>
                                {loading ? <span className="text-slate-600 animate-pulse">···</span> : s.value}
                            </div>
                            <div className="text-[9px] font-black uppercase tracking-widest text-slate-500">{s.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Report CTA Banner */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-accent-orange/20 via-accent-orange/10 to-transparent border border-accent-orange/20 p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
                >
                    <div className="absolute right-0 top-0 size-48 bg-accent-orange/5 blur-3xl rounded-full" />
                    <div>
                        <p className="text-[10px] font-black text-accent-orange uppercase tracking-widest mb-1">Action Civique</p>
                        <h3 className="text-2xl font-black uppercase tracking-tight">Vous voyez quelque chose ?</h3>
                        <p className="text-xs text-slate-400 mt-1 font-medium">Signalez-le maintenant. Votre ville vous remerciera.</p>
                    </div>
                    <button
                        onClick={() => navigate('/report/step1')}
                        className="flex items-center gap-3 h-12 px-8 bg-accent-orange text-white font-black uppercase tracking-widest text-xs rounded-2xl shadow-glow-orange hover:scale-105 transition-all shrink-0"
                    >
                        <Plus size={18} /> Signaler un incident
                    </button>
                </motion.div>

                {/* Incidents Feed */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-black uppercase tracking-tight">Tableau de Bord</h2>
                        <div className="flex items-center gap-2">
                            <div className="flex bg-white/5 border border-white/10 rounded-xl p-1 gap-1">
                                <button
                                    onClick={() => setActiveTab('mes')}
                                    className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${activeTab === 'mes' ? 'bg-accent-orange text-white' : 'text-slate-500 hover:text-white'}`}
                                >
                                    Récents
                                </button>
                                <button
                                    onClick={() => setActiveTab('quartier')}
                                    className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${activeTab === 'quartier' ? 'bg-accent-orange text-white' : 'text-slate-500 hover:text-white'}`}
                                >
                                    Quartier
                                </button>
                            </div>
                            <button onClick={() => dispatch(fetchIncidents())} className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-500 hover:text-white transition-all">
                                <RefreshCw size={14} />
                            </button>
                        </div>
                    </div>

                    {loading && incidents.length === 0 ? (
                        <div className="flex items-center justify-center py-20">
                            <Loader2 size={32} className="animate-spin text-accent-orange" />
                        </div>
                    ) : (
                        <div className="space-y-3">
                            <AnimatePresence>
                                {displayed.map((inc, i) => (
                                    <motion.div
                                        key={inc.id_signalement}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.98 }}
                                        transition={{ delay: i * 0.04 }}
                                        className="glass-dark border border-white/5 rounded-2xl p-5 flex items-center gap-4 hover:border-accent-orange/20 transition-all group"
                                    >
                                        {/* Status Dot */}
                                        <div className={`size-2.5 rounded-full shrink-0 ${inc.statut === 'resolu' ? 'bg-emerald-400' : inc.statut === 'en_cours' ? 'bg-blue-400' : 'bg-accent-orange'} ${inc.statut !== 'resolu' ? 'animate-pulse' : ''}`} />

                                        {/* Content */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-0.5">
                                                <h4 className="text-sm font-black truncate group-hover:text-accent-orange transition-colors">{inc.titre}</h4>
                                                <span className={`px-2 py-0.5 rounded-full border text-[8px] font-black uppercase shrink-0 ${STATUS_STYLE[inc.statut] || 'text-slate-400 bg-white/5 border-white/10'}`}>
                                                    {STATUS_LABEL[inc.statut] || inc.statut}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-3 text-slate-500">
                                                {inc.adresse && (
                                                    <span className="flex items-center gap-1 text-[10px] font-medium truncate">
                                                        <MapPin size={11} /> {inc.adresse}
                                                    </span>
                                                )}
                                                <span className="flex items-center gap-1 text-[10px] font-medium shrink-0">
                                                    <Clock size={11} />
                                                    {new Date(inc.date_heure_signalement).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Action */}
                                        <button
                                            onClick={() => navigate(`/pro/incidents/${inc.id_signalement}`)}
                                            className="size-8 rounded-xl bg-white/5 flex items-center justify-center hover:bg-accent-orange hover:text-white transition-all shrink-0"
                                        >
                                            <ChevronRight size={16} />
                                        </button>
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {displayed.length === 0 && (
                                <div className="text-center py-16 opacity-30">
                                    <AlertTriangle size={40} className="mx-auto mb-3" />
                                    <p className="text-xs font-black uppercase tracking-widest">Aucun incident trouvé</p>
                                </div>
                            )}
                        </div>
                    )}
                </section>

                {/* Footer */}
                <footer className="border-t border-white/5 pt-8 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-600">
                    <div className="flex items-center gap-2">
                        <ShieldCheck size={14} />
                        <p className="text-[10px] font-medium">Plateforme sécurisée de signalement civique.</p>
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest">{user?.email}</p>
                </footer>
            </main>
            <style>{`.tracking-tightest { letter-spacing: -0.05em; } .shadow-glow-orange { box-shadow: 0 0 20px rgba(255,100,50,0.3); }`}</style>
        </div>
    );
};

export default CitoyenDashboard;
