import React from 'react';
import Sidebar from '../../components/Sidebar';
import ProNavbar from '../../components/ProNavbar';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../app/store';
import { fetchIncidents } from '../../features/incidents/incidentsSlice';

import { motion } from 'framer-motion';
import { Search, Filter, Maximize2, Layers, MapPin, Clock } from 'lucide-react';

const ProMap = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { items: incidents, loading } = useSelector((state: RootState) => state.incidents);

    React.useEffect(() => {
        if (incidents.length === 0) {
            dispatch(fetchIncidents());
        }
    }, [dispatch, incidents.length]);
    return (
        <div className="flex bg-[#071526] min-h-screen text-white overflow-hidden">
            <Sidebar activeTab="map" />
            <main className="flex-1 ml-0 lg:ml-72 flex flex-col relative transition-all duration-300">
                <ProNavbar />

                {/* Background Map Simulation */}
                <div className="absolute inset-0 z-0">
                    <img className="w-full h-full object-cover opacity-20 grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxBanKr6P_j-c7xxFwz5XdkNpDvN7CMhKWx9t_fWqnR2L8KTuRoNq5bY66oPu7agRblZxfVhaDF0dI9TIMYwFajASIqlBD53PpXvhrh8UtqOUxuKbtAXNOn4Ub3iOBDh-X9fDDw0Ep0ljiJa82PN0qWoecd35lEUgTeW0PFD3Pn89FkUynlnxVOO8X1gTElX-Q8F4oOLQuxDySnwGUJQmLsFnaSZlfyehEhcIqgcdvOVeFF-1S1ZFx9dNE43BWjyXUIsu3-5EcddIMI" alt="Map" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#071526] via-transparent to-transparent"></div>
                </div>

                {/* Tactical Overlays */}
                <div className="relative z-10 p-4 sm:p-8 flex flex-col h-full pointer-events-none overflow-y-auto no-scrollbar">
                    <header className="flex flex-col sm:flex-row justify-between items-start gap-4 pointer-events-auto">
                        <div className="space-y-1">
                            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter">Carte Tactique</h1>
                            <div className="flex items-center gap-2 text-[10px] font-black text-accent-orange uppercase tracking-widest">
                                <div className="size-2 bg-accent-orange rounded-full animate-pulse"></div> Flux en temps réel
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-white/5 backdrop-blur-xl border border-white/5 rounded-2xl p-1 flex items-center gap-1 overflow-x-auto no-scrollbar">
                                <button className="px-3 sm:px-4 py-2 rounded-xl text-[10px] sm:text-xs font-bold bg-white/10 whitespace-nowrap">Standard</button>
                                <button className="px-3 sm:px-4 py-2 rounded-xl text-[10px] sm:text-xs font-bold text-slate-500 hover:text-white transition-colors whitespace-nowrap">Satellite</button>
                                <button className="px-3 sm:px-4 py-2 rounded-xl text-[10px] sm:text-xs font-bold text-slate-500 hover:text-white transition-colors whitespace-nowrap">Thermique</button>
                            </div>
                        </div>
                    </header>

                    <div className="mt-8 flex flex-col md:flex-row gap-4 pointer-events-auto">
                        <div className="w-full md:w-80 glass-dark border border-white/10 rounded-3xl p-6 space-y-6">
                            <div className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-xl px-4 py-3">
                                <Search size={18} className="text-slate-500" />
                                <input type="text" placeholder="Rechercher secteur..." className="bg-transparent border-none text-xs font-bold focus:ring-0 w-full" />
                            </div>

                            <div className="space-y-4">
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Incidents Actifs ({incidents.length})</p>
                                <div className="space-y-2 max-h-[300px] sm:max-h-[500px] overflow-y-auto no-scrollbar">
                                    {incidents.map(inc => (
                                        <div key={inc.id_signalement} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-accent-orange/30 transition-all cursor-pointer group">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="text-[10px] font-black text-accent-orange uppercase">#{inc.id_signalement}</span>
                                                <span className="text-[9px] font-bold text-slate-500">{new Date(inc.date_heure_signalement).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                            </div>
                                            <h4 className="text-sm font-black uppercase mb-1">{inc.titre}</h4>
                                            <p className="text-[10px] text-slate-400 font-medium">{inc.adresse || "Position GPS"}</p>
                                        </div>
                                    ))}
                                    {incidents.length === 0 && (
                                        <p className="text-center py-10 text-slate-500 text-xs font-bold uppercase">Aucun incident détecté</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto pt-8 flex justify-between items-end pointer-events-auto">
                        <div className="flex gap-2">
                            <button className="size-10 sm:size-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl flex items-center justify-center hover:bg-accent-orange transition-all"><Layers size={20} /></button>
                            <button className="size-10 sm:size-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl flex items-center justify-center hover:bg-accent-orange transition-all"><MapPin size={20} /></button>
                        </div>
                        <div className="flex flex-col gap-2">
                            <button className="size-10 sm:size-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl flex items-center justify-center hover:bg-accent-orange transition-all"><Maximize2 size={20} /></button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ProMap;
