import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    ArrowLeft,
    Globe,
    Radio,
    Zap,
    ShieldCheck,
    Cpu,
    Fingerprint
} from 'lucide-react';

const Onboarding = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-[#071526] text-white min-h-screen flex flex-col font-sans transition-all overflow-hidden relative">

            {/* Dynamisme de fond */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-accent-orange/10 rounded-full blur-[180px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>
                <div className="absolute inset-0 bg-[#071526] opacity-50 bg-[radial-gradient(circle,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:40px_40px]"></div>
            </div>

            {/* En-tête */}
            <header className="relative z-50 flex items-center justify-between px-10 py-10 max-w-[1500px] mx-auto w-full">
                <div className="flex items-center gap-4">
                    <div className="bg-white/5 p-3 rounded-2xl border border-white/10 backdrop-blur-xl">
                        <svg className="w-6 h-6 text-accent-orange" fill="none" viewBox="0 0 48 48"><path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path></svg>
                    </div>
                    <h2 className="text-2xl font-black tracking-tighter uppercase">WEGARD</h2>
                </div>

                <div className="flex items-center gap-6">
                    <div className="hidden sm:flex h-1.5 w-32 bg-white/5 rounded-full overflow-hidden border border-white/10">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '66.6%' }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="h-full bg-accent-orange shadow-glow-orange"
                        />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30">Phase d'inscription 02/03</span>
                </div>
            </header>

            <main className="relative z-10 flex-1 flex items-center justify-center p-10 py-20">
                <div className="max-w-[1300px] w-full grid lg:grid-cols-2 gap-24 items-center">

                    {/* Côté Gauche : Contenu */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-12"
                    >
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-dark border border-white/10">
                                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                                <span className="text-[10px] font-black tracking-[0.3em] uppercase">Transparence Totale</span>
                            </div>
                            <h1 className="text-8xl font-black leading-[0.9] tracking-tighter">
                                Suivez votre <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-orange via-orange-400 to-amber-500">contribution</span> <br />
                                en temps réel.
                            </h1>
                            <p className="text-xl text-slate-400 max-w-lg leading-relaxed font-medium">
                                Plus de trous noirs administratifs. Chaque signalement suit un parcours visible et immuable, de la détection initiale jusqu'à la résolution finale.
                            </p>
                        </div>

                        {/* Blocs de Fonctionnalités */}
                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="p-8 rounded-[2.5rem] glass-dark border border-white/5 space-y-4 group hover:border-accent-orange/30 transition-all hover:bg-white/5">
                                <div className="size-14 rounded-2xl bg-accent-orange/20 flex items-center justify-center text-accent-orange group-hover:scale-110 transition-transform shadow-glow-orange">
                                    <Globe size={28} />
                                </div>
                                <h4 className="font-black text-xl uppercase tracking-tighter">Registre Civique</h4>
                                <p className="text-xs text-slate-500 font-medium leading-relaxed">Signatures horodatées immuables sur un réseau décentralisé communal.</p>
                            </div>
                            <div className="p-8 rounded-[2.5rem] glass-dark border border-white/5 space-y-4 group hover:border-blue-500/30 transition-all hover:bg-white/5">
                                <div className="size-14 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                                    <Radio size={28} />
                                </div>
                                <h4 className="font-black text-xl uppercase tracking-tighter">Signaux en Direct</h4>
                                <p className="text-xs text-slate-500 font-medium leading-relaxed">Diffusion instantanée vers les unités d'intervention locales vérifiées.</p>
                            </div>
                        </div>

                        {/* Actions de Navigation */}
                        <div className="flex items-center gap-8 pt-4">
                            <button
                                onClick={() => navigate('/pro/dashboard')}
                                className="h-20 px-12 bg-accent-orange text-white rounded-3xl flex items-center gap-6 shadow-glow-orange hover:translate-y-[-5px] transition-all group relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-[-20deg]"></div>
                                <span className="relative z-10 text-xl font-black uppercase tracking-tight">Accéder au tableau de bord</span>
                                <ArrowRight className="relative z-10" size={24} />
                            </button>
                            <button
                                onClick={() => navigate('/login')}
                                className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] opacity-30 hover:opacity-100 transition-all"
                            >
                                <ArrowLeft size={18} /> Étape précédente
                            </button>
                        </div>
                    </motion.div>

                    {/* Côté Droit : Cycle de Données */}
                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="relative glass-dark border border-white/10 p-12 rounded-[4rem] shadow-4xl overflow-hidden"
                        >
                            {/* Ligne de balayage animée */}
                            <div className="absolute inset-0 pointer-events-none opacity-5">
                                <div className="absolute top-0 left-0 w-full h-1 bg-white animate-scan"></div>
                            </div>

                            <div className="flex justify-between items-center mb-16 relative z-10">
                                <div className="space-y-1">
                                    <h3 className="font-black text-3xl tracking-tighter italic">Cycle de Vie</h3>
                                    <p className="text-[10px] font-black uppercase text-accent-orange tracking-[0.4em]">CHIFFREMENT VÉRIFIÉ</p>
                                </div>
                                <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
                                    <Cpu size={24} className="text-slate-500" />
                                </div>
                            </div>

                            {/* Timeline détaillée */}
                            <div className="space-y-10 relative z-10">
                                <div className="absolute left-7 top-10 bottom-10 w-[2px] bg-gradient-to-b from-accent-orange via-blue-500 to-white/10"></div>

                                {[
                                    { icon: Zap, label: 'Capture du Signal', desc: 'Prise en charge sécurisée.', color: 'text-accent-orange', bg: 'border-accent-orange shadow-glow-orange', active: true },
                                    { icon: Fingerprint, label: 'Empreinte d\'Identité', desc: 'Signature cryptographique.', color: 'text-blue-400', bg: 'border-blue-500/30', active: false },
                                    { icon: ShieldCheck, label: 'Résolution Finale', desc: 'Bloc de clôture immuable.', color: 'text-white/20', bg: 'border-white/5', active: false }
                                ].map((step, idx) => (
                                    <div key={idx} className={`flex gap-10 items-start group`}>
                                        <div className={`size-14 rounded-2xl bg-[#071526] border-2 flex items-center justify-center shrink-0 transition-all ${step.bg} ${step.color}`}>
                                            <step.icon size={26} />
                                        </div>
                                        <div className={`pt-2 transition-opacity duration-500 ${step.active ? 'opacity-100' : 'opacity-30 group-hover:opacity-100'}`}>
                                            <h5 className="font-black text-xl uppercase tracking-tight leading-none mb-2">{step.label}</h5>
                                            <p className="text-sm font-medium text-slate-500">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Éléments flottants */}
                        <div className="absolute -top-10 -right-10 glass-dark border border-white/10 p-6 rounded-3xl shadow-premium animate-bounce" style={{ animationDuration: '4s' }}>
                            <p className="text-[10px] font-black text-accent-orange mb-1">SIGNALEMENTS</p>
                            <p className="text-xl font-black italic">148.2k</p>
                        </div>
                    </div>
                </div>
            </main>

            <style>{`
                @keyframes scan {
                  0% { transform: translateY(-100%); }
                  100% { transform: translateY(1000%); }
                }
                .animate-scan { animation: scan 3s linear infinite; }
            `}</style>
        </div>
    );
};

export default Onboarding;
