import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search, Filter, Clock, MapPin, ChevronRight, ShieldCheck,
    Activity, AlertCircle, CheckCircle2, Loader2, RefreshCw
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../app/store';
import { fetchIncidents, updateIncidentStatus } from '../../features/incidents/incidentsSlice';
import Sidebar from '../../components/Sidebar';
import ProNavbar from '../../components/ProNavbar';

const STATUS_OPTIONS = ['tous', 'nouveau', 'en_cours', 'resolu', 'rejete'];

const STATUS_LABEL: Record<string, string> = {
    tous: 'Tous',
    nouveau: 'Nouveau',
    en_cours: 'En Cours',
    resolu: 'Résolu',
    rejete: 'Rejeté',
};

const getStatusStyle = (status: string) => {
    switch (status) {
        case 'nouveau': return 'text-accent-orange bg-accent-orange/10 border-accent-orange/30';
        case 'en_cours': return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
        case 'resolu': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
        case 'rejete': return 'text-red-400 bg-red-500/10 border-red-500/30';
        default: return 'text-slate-400 bg-white/5 border-white/10';
    }
};

const Incidents = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const { items: incidents, loading, updating } = useSelector((state: RootState) => state.incidents);
    const { stats } = useSelector((state: RootState) => state.analytics);

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('tous');
    const [updatingId, setUpdatingId] = useState<number | null>(null);

    React.useEffect(() => {
        if (incidents.length === 0) dispatch(fetchIncidents());
    }, [dispatch, incidents.length]);

    const filtered = incidents.filter(inc => {
        const matchSearch = inc.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (inc.description || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchStatus = statusFilter === 'tous' || inc.statut === statusFilter;
        return matchSearch && matchStatus;
    });

    const handleStatusChange = async (id: number, statut: string) => {
        setUpdatingId(id);
        await dispatch(updateIncidentStatus({ id, statut }));
        setUpdatingId(null);
    };

    const NEXT_STATUS: Record<string, { label: string; next: string }> = {
        nouveau: { label: 'Marquer En Cours', next: 'en_cours' },
        en_cours: { label: 'Marquer Résolu', next: 'resolu' },
        resolu: { label: 'Réouvrir', next: 'nouveau' },
        rejete: { label: 'Réouvrir', next: 'nouveau' },
    };

    return (
        <div className="flex bg-[#071526] min-h-screen text-white overflow-hidden font-sans">
            <Sidebar activeTab="incidents" />

            <main className="flex-1 ml-0 lg:ml-64 xl:ml-72 flex flex-col overflow-y-auto no-scrollbar transition-all duration-300">
                <ProNavbar />

                <div className="p-4 sm:p-10 flex flex-col gap-10">
                    {/* Header */}
                    <header className="space-y-3">
                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-accent-orange">
                            <Activity size={14} /> Flux des Signaux en Direct
                        </div>
                        <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tightest leading-none bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent">
                            Gestion des Incidents
                        </h1>
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-widest max-w-xl">
                            Surveillez, analysez et déployez des unités sur tout le territoire en temps réel.
                        </p>
                    </header>

                    {/* Stats Overview */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { label: 'Total', value: stats?.total ?? incidents.length, color: 'text-white' },
                            { label: 'Actifs', value: stats?.active ?? incidents.filter(i => i.statut !== 'resolu').length, color: 'text-accent-orange' },
                            { label: 'Résolus', value: stats?.resolved ?? incidents.filter(i => i.statut === 'resolu').length, color: 'text-emerald-500' },
                            { label: 'Taux', value: `${stats?.resolutionRate ?? 0}%`, color: 'text-blue-400' },
                        ].map((s, i) => (
                            <div key={i} className="glass-dark border border-white/5 rounded-3xl p-6 text-center">
                                <div className={`text-3xl font-black mb-1 ${s.color}`}>{s.value}</div>
                                <div className="text-[9px] font-black uppercase tracking-widest text-slate-500">{s.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Search + Filter Bar */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1 flex items-center gap-3 px-5 py-3 bg-white/5 border border-white/10 rounded-2xl focus-within:border-accent-orange/50 transition-all">
                            <Search size={18} className="text-slate-600 shrink-0" />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                placeholder="Rechercher un incident..."
                                className="bg-transparent border-none focus:ring-0 text-xs font-bold w-full placeholder-slate-600 outline-none"
                            />
                        </div>
                        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                            {STATUS_OPTIONS.map(s => (
                                <button
                                    key={s}
                                    onClick={() => setStatusFilter(s)}
                                    className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${statusFilter === s
                                            ? 'bg-accent-orange text-white border-accent-orange shadow-glow-orange'
                                            : 'bg-white/5 border-white/10 text-slate-500 hover:text-white'
                                        }`}
                                >
                                    {STATUS_LABEL[s]}
                                </button>
                            ))}
                            <button onClick={() => dispatch(fetchIncidents())} className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-500 hover:text-white transition-all">
                                <RefreshCw size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Loading */}
                    {loading && (
                        <div className="flex items-center justify-center py-20">
                            <Loader2 size={36} className="animate-spin text-accent-orange" />
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && filtered.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-24 opacity-30">
                            <AlertCircle size={56} className="mb-4" />
                            <p className="text-[11px] font-black uppercase tracking-widest">Aucun incident trouvé</p>
                        </div>
                    )}

                    {/* Incidents Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        <AnimatePresence>
                            {filtered.map((inc, i) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ delay: i * 0.05 }}
                                    key={inc.id_signalement}
                                    className="glass-dark border border-white/10 rounded-[2.5rem] p-8 group cursor-pointer hover:border-accent-orange/30 transition-all relative overflow-hidden flex flex-col h-full"
                                >
                                    {/* Card Header */}
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="text-[10px] font-black text-slate-600 uppercase">#{inc.id_signalement}</div>
                                        <span className={`px-3 py-1 rounded-full border text-[9px] font-black uppercase tracking-widest ${getStatusStyle(inc.statut)}`}>
                                            {STATUS_LABEL[inc.statut] || inc.statut}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3
                                        onClick={() => navigate(`/pro/incidents/${inc.id_signalement}`)}
                                        className="text-lg font-black uppercase tracking-tight group-hover:text-accent-orange transition-colors mb-4 flex-1"
                                    >
                                        {inc.titre}
                                    </h3>

                                    {/* Meta */}
                                    <div className="space-y-2 mb-6">
                                        {inc.adresse && (
                                            <div className="flex items-center gap-2 text-slate-400">
                                                <MapPin size={13} />
                                                <span className="text-xs font-medium truncate">{inc.adresse}</span>
                                            </div>
                                        )}
                                        <div className="flex items-center gap-2 text-slate-500">
                                            <Clock size={13} />
                                            <span className="text-[10px] font-bold uppercase tracking-widest">
                                                {new Date(inc.date_heure_signalement).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="pt-5 border-t border-white/5 flex items-center justify-between gap-3">
                                        {NEXT_STATUS[inc.statut] && (
                                            <button
                                                onClick={() => handleStatusChange(inc.id_signalement, NEXT_STATUS[inc.statut].next)}
                                                disabled={updatingId === inc.id_signalement}
                                                className="flex-1 h-9 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-300 hover:bg-white/10 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                                            >
                                                {updatingId === inc.id_signalement ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={14} />}
                                                {NEXT_STATUS[inc.statut].label}
                                            </button>
                                        )}
                                        <button
                                            onClick={() => navigate(`/pro/incidents/${inc.id_signalement}`)}
                                            className="size-9 rounded-xl bg-white/5 flex items-center justify-center hover:bg-accent-orange hover:text-white transition-all shrink-0"
                                        >
                                            <ChevronRight size={18} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {/* Report New */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            onClick={() => navigate('/report/step1')}
                            className="border-2 border-dashed border-white/10 rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-accent-orange/50 hover:bg-accent-orange/5 transition-all min-h-[260px]"
                        >
                            <div className="size-14 rounded-3xl bg-white/5 flex items-center justify-center text-slate-500 group-hover:bg-accent-orange group-hover:text-white group-hover:shadow-glow-orange transition-all mb-4">
                                <Activity size={28} />
                            </div>
                            <h4 className="text-base font-black uppercase tracking-tight mb-1">Signaler un Incident</h4>
                            <p className="text-[10px] text-slate-500 font-medium max-w-[180px]">
                                Ajouter manuellement une anomalie pour intervention.
                            </p>
                        </motion.div>
                    </div>

                    {/* Footer */}
                    <footer className="mt-10 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 pb-6">
                        <div className="flex items-center gap-3 text-slate-600">
                            <ShieldCheck size={16} />
                            <p className="text-[10px] font-medium">Plateforme sécurisée de surveillance territoriale. Actions tracées et auditées.</p>
                        </div>
                    </footer>
                </div>
            </main>

            <style>{`.no-scrollbar::-webkit-scrollbar { display: none; } .tracking-tightest { letter-spacing: -0.05em; }`}</style>
        </div>
    );
};

export default Incidents;
