import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import ProNavbar from '../../components/ProNavbar';
import { motion } from 'framer-motion';
import { Users, Shield, Award, Search, MessageSquare, ThumbsUp, Loader2, Star } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../app/store';
import { fetchContributors } from '../../features/community/communitySlice';

const RANK_COLORS = [
    'from-yellow-400 to-amber-600',  // 1st
    'from-slate-400 to-slate-600',   // 2nd
    'from-orange-700 to-orange-900', // 3rd
];

const Community = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { contributors, loading } = useSelector((state: RootState) => state.community);
    const { items: incidents } = useSelector((state: RootState) => state.incidents);
    const { user } = useSelector((state: RootState) => state.auth);

    const [search, setSearch] = useState('');

    React.useEffect(() => {
        if (contributors.length === 0) dispatch(fetchContributors());
    }, [dispatch, contributors.length]);

    const filtered = contributors.filter(c =>
        c.nom.toLowerCase().includes(search.toLowerCase())
    );

    const totalVotes = contributors.reduce((acc, c) => acc + c.count, 0);
    const userContrib = contributors.find(c => c.email === user?.email);
    const userRank = userContrib ? contributors.indexOf(userContrib) + 1 : null;

    return (
        <div className="flex bg-[#071526] min-h-screen text-white overflow-hidden font-sans">
            <Sidebar activeTab="community" />
            <main className="flex-1 ml-0 lg:ml-64 xl:ml-72 flex flex-col overflow-y-auto no-scrollbar transition-all duration-300">
                <ProNavbar />

                <div className="p-4 sm:p-10 flex flex-col gap-10">
                    {/* Header */}
                    <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
                        <div className="space-y-1">
                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-accent-orange">
                                <Users size={14} /> Réseau Civique
                            </div>
                            <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tightest bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent">
                                Réseau Civique
                            </h1>
                            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
                                Connectez-vous avec les gardiens du protocole.
                            </p>
                        </div>
                        <div className="flex items-center gap-3 px-5 py-3 bg-white/5 border border-white/10 rounded-2xl focus-within:border-accent-orange/50 transition-all w-full sm:w-auto">
                            <Search size={16} className="text-slate-600 shrink-0" />
                            <input
                                type="text"
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Rechercher gardien..."
                                className="bg-transparent border-none focus:ring-0 text-xs font-bold w-full placeholder-slate-600 outline-none"
                            />
                        </div>
                    </header>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

                        {/* Leaderboard */}
                        <div className="xl:col-span-2 space-y-6">
                            <div className="glass-dark border border-white/10 rounded-[2rem] p-6 sm:p-8">
                                <h3 className="text-xl font-black uppercase tracking-tight mb-8">Top Contributeurs</h3>

                                {loading && contributors.length === 0 ? (
                                    <div className="flex items-center justify-center py-16">
                                        <Loader2 size={32} className="animate-spin text-accent-orange" />
                                    </div>
                                ) : filtered.length === 0 ? (
                                    <p className="text-center py-10 text-slate-500 text-xs font-bold uppercase">Aucun résultat</p>
                                ) : (
                                    <div className="space-y-3">
                                        {filtered.map((contrib, i) => (
                                            <motion.div
                                                key={contrib.id}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.06 }}
                                                className="flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group gap-4"
                                            >
                                                <div className="flex items-center gap-4 min-w-0">
                                                    <span className={`text-base font-black w-7 shrink-0 ${i < 3 ? 'text-white' : 'text-slate-700'}`}>
                                                        {String(i + 1).padStart(2, '0')}
                                                    </span>
                                                    <div className={`size-10 sm:size-12 rounded-xl bg-gradient-to-br ${RANK_COLORS[i] || 'from-slate-700 to-slate-900'} p-0.5 shrink-0`}>
                                                        <div className="w-full h-full bg-[#0c213c] rounded-[10px] flex items-center justify-center font-black text-xs sm:text-base uppercase">
                                                            {contrib.nom?.[0] || '?'}
                                                        </div>
                                                    </div>
                                                    <div className="min-w-0">
                                                        <h4 className="font-bold text-sm truncate">{contrib.nom || 'Anonyme'}</h4>
                                                        <div className="flex items-center gap-1.5">
                                                            <Shield size={10} className="text-accent-orange shrink-0" />
                                                            <span className="text-[10px] font-black text-slate-500 uppercase truncate">
                                                                {contrib.count} signalement{contrib.count > 1 ? 's' : ''}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-right ml-auto shrink-0">
                                                    <p className="text-sm font-black uppercase">{contrib.count * 50} pts</p>
                                                    <p className={`text-[9px] font-bold uppercase ${contrib.count > 0 ? 'text-emerald-500' : 'text-slate-600'}`}>
                                                        {contrib.count > 0 ? 'Actif' : 'Inactif'}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Recent incidents (community feedback) */}
                            <div className="glass-dark border border-white/10 rounded-[2rem] p-6 sm:p-8">
                                <h3 className="text-xl font-black uppercase tracking-tight mb-6 flex items-center gap-3">
                                    <MessageSquare size={20} className="text-accent-orange" />
                                    Signalements Récents
                                </h3>
                                <div className="space-y-3">
                                    {incidents.slice(0, 5).map(inc => (
                                        <div key={inc.id_signalement} className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-accent-orange/20 transition-all">
                                            <div className="size-8 rounded-xl bg-accent-orange/10 border border-accent-orange/20 flex items-center justify-center shrink-0">
                                                <ThumbsUp size={14} className="text-accent-orange" />
                                            </div>
                                            <div className="min-w-0">
                                                <h4 className="text-sm font-black truncate">{inc.titre}</h4>
                                                <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">
                                                    Score crédibilité : <span className="text-white">{inc.score_credibilite ?? 0}</span>
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                    {incidents.length === 0 && (
                                        <p className="text-center py-8 text-slate-500 text-xs font-bold uppercase">Aucun signalement actif</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar – My Profile */}
                        <aside className="space-y-6">
                            <div className="glass-dark border border-white/10 rounded-[2rem] p-6 sm:p-8 space-y-6">
                                <h3 className="text-xl font-black uppercase tracking-tight">Votre Réputation</h3>

                                <div className="p-6 rounded-2xl bg-accent-orange/10 border border-accent-orange/20 text-center relative overflow-hidden">
                                    <div className="absolute top-0 right-0 size-24 bg-accent-orange/5 blur-2xl -translate-y-12 translate-x-12"></div>
                                    <Award className="size-10 text-accent-orange mx-auto mb-3 relative z-10" />
                                    <p className="text-2xl font-black mb-1 relative z-10">
                                        {userContrib ? (userContrib.count > 5 ? 'Expert' : 'Contributeur') : 'Nouveau'}
                                    </p>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-accent-orange/60 relative z-10">
                                        {userRank ? `Rang #${userRank}` : 'Non classé'}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white/5 border border-white/5 rounded-2xl p-4 text-center">
                                        <p className="text-xl sm:text-2xl font-black">{userContrib?.count ?? 0}</p>
                                        <p className="text-[9px] font-black uppercase text-slate-500">Signalements</p>
                                    </div>
                                    <div className="bg-white/5 border border-white/5 rounded-2xl p-4 text-center">
                                        <p className="text-xl sm:text-2xl font-black">{(userContrib?.count ?? 0) * 50}</p>
                                        <p className="text-[9px] font-black uppercase text-slate-500">Points</p>
                                    </div>
                                </div>
                            </div>

                            {/* Community Stats */}
                            <div className="glass-dark border border-white/10 rounded-[2rem] p-6 space-y-4">
                                <h3 className="text-base font-black uppercase tracking-tight">Statistiques Réseau</h3>
                                <div className="space-y-3">
                                    {[
                                        { label: 'Membres actifs', value: contributors.filter(c => c.count > 0).length },
                                        { label: 'Total signalements', value: totalVotes },
                                        { label: 'Incidents résolus', value: incidents.filter(i => i.statut === 'resolu').length },
                                    ].map((s, i) => (
                                        <div key={i} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                                            <span className="text-[10px] font-black uppercase text-slate-500">{s.label}</span>
                                            <span className="text-sm font-black">{s.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>
            <style>{`.no-scrollbar::-webkit-scrollbar { display: none; } .tracking-tightest { letter-spacing: -0.05em; }`}</style>
        </div>
    );
};

export default Community;
