import React from 'react';
import Sidebar from '../../components/Sidebar';
import ProNavbar from '../../components/ProNavbar';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Shield, Bell, Key, Cpu, Globe, ArrowRight, Lock, User } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../../app/store';

const ProSettings = () => {
    const { user } = useSelector((state: RootState) => state.auth);
    const securityItems = [
        { label: 'Double Authentification', desc: 'Sécurisez votre compte avec un jeton matériel.', icon: Key },
        { label: 'Chiffrement de Bout en Bout', desc: 'Toutes les communications sortantes sont cryptées via AES-256.', icon: Lock },
        { label: 'Logs de Connexion', desc: 'Surveillez les accès à votre interface pro.', icon: Globe }
    ];

    return (
        <div className="flex bg-[#071526] min-h-screen text-white overflow-hidden">
            <Sidebar activeTab="settings" />
            <main className="flex-1 ml-0 lg:ml-64 xl:ml-72 flex flex-col overflow-y-auto no-scrollbar transition-all duration-300">
                <ProNavbar />
                <div className="p-4 sm:p-10 space-y-8 max-w-4xl">
                    <header className="mb-2">
                        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter">Paramètres Système</h1>
                        <p className="text-sm text-slate-500 font-medium">Gestion des protocoles et préférences sécurité.</p>
                    </header>

                    {/* User Profile */}
                    <section className="glass-dark border border-white/10 rounded-[2.5rem] p-8 flex items-center gap-6">
                        <div className="size-16 rounded-2xl bg-accent-orange/10 border border-accent-orange/20 flex items-center justify-center shrink-0">
                            <User size={28} className="text-accent-orange" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-0.5">Compte Connecté</p>
                            <h3 className="text-xl font-black">{user?.full_name || 'Administrateur'}</h3>
                            <p className="text-xs text-slate-400 font-medium mt-0.5">{user?.email || '—'}</p>
                        </div>
                        <div className="ml-auto">
                            <span className="text-[10px] font-black uppercase bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full border border-emerald-500/20">Session Active</span>
                        </div>
                    </section>
                    {/* Security Section */}
                    <section className="glass-dark border border-white/10 rounded-[2.5rem] overflow-hidden">
                        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                            <div className="flex items-center gap-4">
                                <Shield className="text-accent-orange" />
                                <h2 className="text-xl font-black uppercase">Sécurité du Nœud</h2>
                            </div>
                            <span className="text-[10px] font-black uppercase bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full border border-emerald-500/20">Protégé</span>
                        </div>
                        <div className="p-8 space-y-6">
                            {securityItems.map((item, i) => (
                                <div key={i} className="flex items-center justify-between group cursor-pointer hover:translate-x-2 transition-transform">
                                    <div className="flex items-center gap-4">
                                        <div className="size-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-white transition-colors">
                                            <item.icon size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm">{item.label}</h4>
                                            <p className="text-xs text-slate-500">{item.desc}</p>
                                        </div>
                                    </div>
                                    <ArrowRight size={18} className="text-slate-700 group-hover:text-accent-orange transition-colors" />
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Preferences Section */}
                    <section className="grid md:grid-cols-2 gap-8">
                        <div className="glass-dark border border-white/10 rounded-[2.5rem] p-8">
                            <h3 className="text-lg font-black uppercase mb-6 flex items-center gap-3">
                                <Bell size={18} className="text-accent-orange" /> Alertes
                            </h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <span className="text-xs font-bold uppercase">Push Critiques</span>
                                    <div className="size-5 bg-accent-orange rounded-full border-4 border-[#0c213c]"></div>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 opacity-40">
                                    <span className="text-xs font-bold uppercase">Rapports Hebdo</span>
                                    <div className="size-5 bg-white/10 rounded-full"></div>
                                </div>
                            </div>
                        </div>
                        <div className="glass-dark border border-white/10 rounded-[2.5rem] p-8 bg-accent-orange/5 border-accent-orange/20">
                            <h3 className="text-lg font-black uppercase mb-6 flex items-center gap-3">
                                <Cpu size={18} className="text-accent-orange" /> Performance
                            </h3>
                            <p className="text-[10px] text-slate-400 font-medium leading-relaxed mb-6 italic">
                                Optimisez la consommation de données de votre terminal pour les zones à faible connectivité.
                            </p>
                            <button className="w-full py-4 bg-accent-orange text-white font-black uppercase tracking-widest text-xs rounded-xl shadow-glow-orange">Activer Mode Tactique</button>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default ProSettings;
