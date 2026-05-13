import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Search,
    Bell,
    Plus,
    Navigation,
    Layers,
    ShieldCheck,
    Filter,
    ChevronRight,
    MoreVertical,
    Activity,
    AlertTriangle,
    Clock,
    TrendingUp,
    BrainCircuit,
    Zap
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../app/store';
import { fetchStats, fetchTrends } from '../../features/analytics/analyticsSlice';
import { fetchIncidents } from '../../features/incidents/incidentsSlice';
import { fetchActiveAlerts } from '../../features/alerts/alertsSlice';
import Sidebar from '../../components/Sidebar';
import ProNavbar from '../../components/ProNavbar';

const Dashboard = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const { stats, loading: statsLoading } = useSelector((state: RootState) => state.analytics);
    const { items: incidents, loading: incidentsLoading } = useSelector((state: RootState) => state.incidents);
    const { activeAlerts } = useSelector((state: RootState) => state.alerts);

    React.useEffect(() => {
        if (!stats) dispatch(fetchStats());
        if (incidents.length === 0) dispatch(fetchIncidents());
        if (activeAlerts.length === 0) dispatch(fetchActiveAlerts());
    }, [dispatch, stats, incidents.length, activeAlerts.length]);

    // Mapping des couleurs par statut
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'nouveau': return 'border-accent-orange';
            case 'en_cours': return 'border-blue-500';
            case 'resolu': return 'border-emerald-500';
            default: return 'border-slate-500';
        }
    };

    return (
        <div className="flex h-screen w-full overflow-hidden font-sans bg-background-light dark:bg-[#071526] text-slate-900 dark:text-slate-100 transition-colors duration-700">

            {/* Barre latérale */}
            <Sidebar activeTab="dashboard" />

            {/* Zone de contenu principal */}
            <main className="flex-1 ml-0 lg:ml-64 xl:ml-72 flex flex-col relative h-full transition-all duration-300">
                <ProNavbar />


                {/* Matrice de Contenu */}
                <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden no-scrollbar">

                    {/* Gauche : Carte & Vue Tactique */}
                    <div className="w-full xl:w-[65%] p-4 sm:p-6 flex flex-col gap-6">
                        {activeAlerts.length > 0 && (
                            <motion.div
                                initial={{ y: -20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                className="mb-8 bg-red-500/10 border border-red-500/20 rounded-3xl p-6 flex items-center justify-between group cursor-pointer hover:bg-red-500/20 transition-all"
                            >
                                <div className="flex items-center gap-6">
                                    <div className="size-12 bg-red-500 rounded-2xl flex items-center justify-center text-white shadow-glow-red animate-pulse">
                                        <Zap size={24} />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-xl font-black uppercase text-red-500 tracking-tight">{activeAlerts[0].titre}</h3>
                                        <p className="text-xs text-red-400/80 font-medium">{activeAlerts[0].message}</p>
                                    </div>
                                </div>
                                <button className="px-6 py-2.5 bg-red-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all">VOIR L'ALERTE</button>
                            </motion.div>
                        )}
                        <div className="h-[400px] xl:flex-1 relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden border border-white/5 shadow-3xl bg-[#0c213c]">
                            {/* Carte Tactique */}
                            <img
                                className="w-full h-full object-cover opacity-40 mix-blend-screen grayscale contrast-125"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxNvxDUrLjUi5Vj6EjaTILSySW0FRa2R-qOnroY9L1zs49mKC-5T89F4KRiS7nI0NVNXRcycPhDU64v_-MoG7y71_xSiVdttY_gEKSfl4XB-Gfo6apS1qhByusIHpwxvefY0XZ_kc8uIjP3C0-PEMgOu3ngtFj_S6FyDIf7GcMiQa4efQC-oek_qUz85k09jLR7xLlLg-pzI5Qgmva0DfBkjFVCL4Ch9DqibPNR5nwTZPC1aM8Nn7-zkaYYXY8g_oDaypPofx_5rA"
                                alt="Carte"
                            />
                            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,rgba(255,107,0,0.05)_1px,transparent_1px)] bg-[length:40px_40px]"></div>

                            {/* Contrôles superposés */}
                            <div className="absolute top-6 left-6 flex flex-col gap-2">
                                <button className="p-3 bg-white/10 backdrop-blur-md rounded-xl text-white border border-white/5 hover:bg-white/20 transition-all"><Layers size={20} /></button>
                                <button className="p-3 bg-white/10 backdrop-blur-md rounded-xl text-white border border-white/5 hover:bg-white/20 transition-all"><Navigation size={20} /></button>
                            </div>

                            {/* Marqueurs de signaux réels */}
                            {incidents.slice(0, 10).map((inc, i) => (
                                <motion.div
                                    key={inc.id_signalement}
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    onClick={() => navigate(`/pro/incidents/${inc.id_signalement}`)}
                                    style={{
                                        top: `${((inc.latitude - 10) % 80) + 10}%`, // Simple projection simulation
                                        left: `${((inc.longitude - 10) % 80) + 10}%`
                                    }}
                                    className="absolute size-4 bg-accent-orange/40 rounded-full border border-accent-orange flex items-center justify-center shadow-glow-orange cursor-pointer hover:scale-150 transition-transform"
                                >
                                    <div className="size-1.5 bg-accent-orange rounded-full animate-pulse"></div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Indicateurs Analytiques */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                            <div className="glass-dark border-white/5 rounded-[2rem] p-6 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <div className="p-2.5 bg-blue-500/10 rounded-xl text-blue-400">
                                        <TrendingUp size={20} />
                                    </div>
                                    <span className="text-[10px] font-black text-emerald-400">STABLE</span>
                                </div>
                                <div className="mt-4">
                                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Rendement Civique</p>
                                    <h4 className="text-2xl font-black text-white mt-1">{stats?.total || 0} <span className="text-xs text-slate-600 font-bold">TOTAL</span></h4>
                                </div>
                            </div>
                            <div className="glass-dark border-white/5 rounded-[2rem] p-6 flex flex-col justify-between border-b-2 border-accent-orange">
                                <div className="flex justify-between items-start">
                                    <div className="p-2.5 bg-accent-orange/10 rounded-xl text-accent-orange">
                                        <Zap size={20} />
                                    </div>
                                    <span className="text-[10px] font-black text-slate-500 uppercase">EN COURS</span>
                                </div>
                                <div className="mt-4">
                                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Incidents Actifs</p>
                                    <h4 className="text-2xl font-black text-white mt-1">{stats?.active || 0} <span className="text-xs text-slate-600 font-bold">TOTAL</span></h4>
                                </div>
                            </div>
                            <div className="glass-dark border-white/5 rounded-[2rem] p-6 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <div className="p-2.5 bg-emerald-500/10 rounded-xl text-emerald-400">
                                        <ShieldCheck size={20} />
                                    </div>
                                    <span className="text-[10px] font-black text-slate-500">{stats?.resolutionRate || 0}%</span>
                                </div>
                                <div className="mt-4">
                                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Taux de Résolution</p>
                                    <h4 className="text-2xl font-black text-white mt-1">{stats?.resolved || 0} <span className="text-xs text-slate-600 font-bold">RÉSOLUS</span></h4>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Droite : Flux de signaux & IA */}
                    <aside className="w-full xl:w-[35%] p-4 sm:p-6 xl:pl-0 flex flex-col gap-6">
                        {/* Boîte IA */}
                        <div className="glass-dark border-white/10 rounded-[2rem] sm:rounded-[2.5rem] p-8 space-y-6 bg-gradient-to-br from-white/5 to-transparent relative overflow-hidden group">
                            <div className="absolute top-0 right-0 size-32 bg-accent-orange/5 blur-3xl -translate-y-12 translate-x-12 group-hover:bg-accent-orange/10 transition-colors duration-700"></div>

                            <div className="flex items-center gap-4 relative z-10">
                                <div className="size-12 rounded-2xl bg-accent-orange flex items-center justify-center text-white shadow-glow-orange">
                                    <BrainCircuit size={24} />
                                </div>
                                <div>
                                    <h3 className="font-black text-lg tracking-tight">Analyse IA de Dispatch</h3>
                                    <p className="text-[10px] font-black uppercase text-accent-orange tracking-widest">Module #Analyse-B9</p>
                                </div>
                            </div>

                            <p className="text-xs text-slate-400 leading-relaxed relative z-10 font-medium italic">
                                {incidents.length > 0
                                    ? `"${incidents[0].titre} détecté. Probabilité de fatigue structurelle élevée. Recommandation : intervention immédiate via le protocole ${incidents[0].priorite?.toUpperCase()}."`
                                    : '"Aucun signal critique détecté par le module IA pour le moment. Surveillance standard active."'}
                            </p>

                            <button className="w-full h-12 rounded-xl bg-white/5 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                                Déployer l'unité d'intervention
                            </button>
                        </div>

                        {/* Flux de Signaux Récents */}
                        <div className="flex-1 glass-dark border-white/5 rounded-[2rem] sm:rounded-[2.5rem] flex flex-col overflow-hidden min-h-[400px]">
                            <div className="p-8 pb-4 flex justify-between items-center border-b border-white/5">
                                <h2 className="text-white text-lg font-black uppercase tracking-tight">Flux de Signaux</h2>
                                <Filter size={18} className="text-slate-500" />
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
                                {incidents.slice(0, 5).map((inc) => (
                                    <motion.div
                                        whileHover={{ x: -10 }}
                                        key={inc.id_signalement}
                                        className={`glass-dark border-white/5 rounded-2xl p-5 hover:bg-white/5 transition-all cursor-pointer group border-l-4 ${getStatusColor(inc.statut)}`}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{inc.statut}</span>
                                            <div className="flex items-center gap-1.5 text-slate-600 text-[9px] font-bold">
                                                <Clock size={10} /> {new Date(inc.date_heure_signalement).toLocaleDateString()}
                                            </div>
                                        </div>
                                        <h4 className="text-white text-sm font-black group-hover:text-accent-orange transition-colors tracking-tight">{inc.titre}</h4>
                                        <div className="mt-4 flex justify-end">
                                            <ChevronRight size={14} className="text-slate-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>

                {/* Bouton d'action flottant */}
                <div className="absolute bottom-10 left-10 z-50">
                    <button
                        onClick={() => navigate('/report/step1')}
                        className="h-20 px-10 bg-accent-orange text-white flex items-center gap-6 rounded-3xl shadow-glow-orange hover:translate-y-[-8px] transition-all duration-500 group overflow-hidden relative"
                    >
                        <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-[-15deg]"></div>
                        <div className="relative z-10 size-10 rounded-xl bg-white/20 flex items-center justify-center group-hover:rotate-90 transition-transform">
                            <Plus size={24} strokeWidth={3} />
                        </div>
                        <span className="relative z-10 text-lg font-black tracking-tighter uppercase">Nouveau Signalement</span>
                    </button>
                </div>
            </main>

            <style>{`
                .no-scrollbar::-webkit-scrollbar { display: none; }
            `}</style>
        </div>
    );
};

export default Dashboard;
