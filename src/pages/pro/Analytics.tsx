import React from 'react';
import { motion } from 'framer-motion';
import {
    BarChart3,
    PieChart,
    Activity,
    TrendingUp,
    Zap,
    ShieldCheck,
    AlertTriangle
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../app/store';
import { fetchStats, fetchTrends } from '../../features/analytics/analyticsSlice';
import Sidebar from '../../components/Sidebar';
import ProNavbar from '../../components/ProNavbar';


const Analytics = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { stats, trends, loading } = useSelector((state: RootState) => state.analytics);

    React.useEffect(() => {
        if (!stats) dispatch(fetchStats());
        if (trends.length === 0) dispatch(fetchTrends());
    }, [dispatch, stats, trends.length]);

    return (
        <div className="flex h-screen w-full overflow-hidden font-sans bg-[#071526] text-white">
            <Sidebar activeTab="analytics" />

            <main className="flex-1 ml-0 lg:ml-64 xl:ml-72 flex flex-col overflow-y-auto no-scrollbar transition-all duration-300">
                <ProNavbar />

                <div className="p-4 sm:p-10 flex flex-col">
                    {/* En-tête */}
                    <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-8 sm:mb-12">
                        <div className="space-y-2">
                            <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter">Matrice d'Analyse</h1>
                            <p className="text-[10px] sm:text-sm font-medium opacity-40 uppercase tracking-[0.2em]">Renseignement Géo-Spatial</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-3 px-4 sm:px-6 py-2 sm:py-3 glass-dark border border-white/10 rounded-2xl shrink-0">
                                <Activity size={18} className="text-emerald-400" />
                                <span className="text-[10px] sm:text-xs font-black">RÉSEAU ACTIF</span>
                            </div>
                        </div>
                    </header>


                    {/* Cartes de Performance – données réelles */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
                        {[
                            { label: 'Total Signalements', value: stats?.total ?? '—', trend: 'Cumulé', icon: Zap, color: 'text-accent-orange' },
                            { label: 'Incidents Actifs', value: stats?.active ?? '—', trend: 'En cours', icon: AlertTriangle, color: 'text-blue-400' },
                            { label: 'Résolus', value: stats?.resolved ?? '—', trend: 'Traités', icon: ShieldCheck, color: 'text-emerald-400' },
                            { label: 'Taux de Résolution', value: stats ? `${stats.resolutionRate}%` : '—', trend: 'Efficacité', icon: Activity, color: 'text-purple-400' }
                        ].map((stat, i) => (stat &&
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="glass-dark border border-white/5 p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] relative overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 size-24 bg-white/5 blur-2xl -translate-y-12 translate-x-12"></div>
                                <div className={`p-3 rounded-2xl bg-white/5 ${stat.color} w-fit mb-4 sm:mb-6`}>
                                    <stat.icon size={22} />
                                </div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{stat.label}</p>
                                <div className="flex items-baseline gap-3 mt-1">
                                    <h3 className="text-2xl sm:text-3xl font-black">
                                        {loading ? <span className="animate-pulse text-slate-600">···</span> : stat.value}
                                    </h3>
                                    <span className="text-[10px] font-bold text-slate-500">{stat.trend}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Zone des Graphiques */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 sm:mb-12">
                        <div className="lg:col-span-2 glass-dark border border-white/5 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 h-[400px] sm:h-[500px] relative overflow-hidden flex flex-col">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-10">
                                <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight">Flux d'Intelligence 7J</h3>
                                <div className="flex gap-2">
                                    <button className="px-4 py-1.5 rounded-full bg-white text-black text-[10px] font-black uppercase">Volume</button>
                                    <button className="px-4 py-1.5 rounded-full bg-white/5 text-white/40 text-[10px] font-black uppercase border border-white/10">Type</button>
                                </div>
                            </div>

                            {/* Visualisation Graphique */}
                            <div className="flex-1 flex items-end gap-1.5 sm:gap-3 px-2 sm:px-4 pb-4">
                                {trends.map((count, i) => {
                                    const max = Math.max(...trends);
                                    const h = max > 0 ? (count / max) * 100 : 0;
                                    return (
                                        <div key={i} className="flex-1 group relative">
                                            <motion.div
                                                initial={{ height: 0 }}
                                                animate={{ height: `${Math.max(h, 5)}%` }}
                                                transition={{ duration: 1, delay: i * 0.05 }}
                                                className="w-full bg-gradient-to-t from-accent-orange/20 via-accent-orange/60 to-accent-orange rounded-t-lg sm:rounded-t-xl relative shadow-glow-orange"
                                            />
                                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-[8px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                                                {count} Sig.
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="glass-dark border border-white/5 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 flex flex-col">
                            <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight mb-6 sm:mb-8">Zones Sensibles</h3>
                            <div className="flex-1 space-y-4 sm:space-y-6">
                                {[
                                    { zone: 'District 04', val: 84, color: 'bg-accent-orange' },
                                    { zone: 'Secteur B', val: 62, color: 'bg-blue-500' },
                                    { zone: 'Hub 9', val: 45, color: 'bg-emerald-500' },
                                    { zone: 'Zone A1', val: 30, color: 'bg-purple-500' }
                                ].map((zone, i) => (
                                    <div key={i} className="space-y-2 sm:space-y-3">
                                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
                                            <span>{zone.zone}</span>
                                            <span className="text-white">{zone.val}%</span>
                                        </div>
                                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${zone.val}%` }}
                                                className={`h-full ${zone.color} rounded-full`}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 pt-8 border-t border-white/5">
                                <button className="w-full h-12 sm:h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all shrink-0">
                                    Exportation <TrendingUp size={16} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Barre de statut finale */}
                    <div className="glass-dark border border-white/10 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 mb-4">
                        <div className="flex items-center gap-4 sm:gap-6">
                            <div className="size-12 sm:size-16 rounded-2xl sm:rounded-3xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                                <ShieldCheck size={32} className="size-6 sm:size-8" />
                            </div>
                            <div className="space-y-1">
                                <h4 className="text-lg sm:text-xl font-black uppercase tracking-tight">Intégrité : VÉRIFIÉE</h4>
                                <p className="text-[10px] sm:text-xs font-medium text-slate-500">Données signées cryptographiquement.</p>
                            </div>
                        </div>
                        <button className="h-14 sm:h-16 px-6 sm:px-10 w-full md:w-auto rounded-2xl bg-accent-orange text-white font-black uppercase tracking-widest text-xs sm:text-sm shadow-glow-orange hover:translate-y-[-5px] transition-all shrink-0">
                            Synchroniser
                        </button>
                    </div>
                </div>
            </main>

        </div>
    );
};

export default Analytics;
