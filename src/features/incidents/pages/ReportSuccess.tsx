import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, Share2, Download, Home } from 'lucide-react';

const ReportSuccess = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-[#071526] text-white min-h-screen flex flex-col font-sans transition-all overflow-hidden items-center justify-center p-6">
            {/* Arrière-plan dynamique */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-accent-orange/10 rounded-full blur-[150px] animate-pulse"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-2xl w-full glass-dark border border-white/10 rounded-[3rem] p-12 text-center relative z-10 shadow-3xl"
            >
                {/* Icône de succès */}
                <div className="flex justify-center mb-10">
                    <div className="relative">
                        <motion.div
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute -inset-8 bg-emerald-500/20 rounded-full blur-2xl"
                        />
                        <div className="size-24 rounded-3xl bg-emerald-500 text-white flex items-center justify-center shadow-[0_20px_40px_rgba(16,185,129,0.3)] relative z-10">
                            <ShieldCheck size={50} strokeWidth={2.5} />
                        </div>
                    </div>
                </div>

                <div className="space-y-4 mb-12">
                    <h1 className="text-5xl font-black uppercase tracking-tighter">Signalement Envoyé</h1>
                    <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-md mx-auto">
                        Votre signalement a été enregistré et transmis au registre civique. Les équipes municipales ont été notifiées.
                    </p>
                </div>

                {/* Carte d'identifiant */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-12 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="text-left">
                        <p className="text-[10px] font-black uppercase text-accent-orange tracking-widest mb-1">Numéro de Signalement</p>
                        <p className="text-xl font-mono font-bold tracking-tight">WGD-9920-X82</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors">
                            <Download size={20} className="text-slate-300" />
                        </button>
                        <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors">
                            <Share2 size={20} className="text-slate-300" />
                        </button>
                    </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                    <button
                        onClick={() => navigate('/pro/dashboard')}
                        className="h-16 bg-white text-primary-base font-black uppercase tracking-widest text-sm rounded-2xl shadow-premium hover:translate-y-[-5px] transition-all flex items-center justify-center gap-3"
                    >
                        <Home size={20} /> Retour à l'accueil
                    </button>
                    <button
                        onClick={() => navigate('/report/step1')}
                        className="h-16 bg-accent-orange text-white font-black uppercase tracking-widest text-sm rounded-2xl shadow-glow-orange hover:translate-y-[-5px] transition-all flex items-center justify-center gap-3"
                    >
                        Nouveau Signalement <ArrowRight size={20} />
                    </button>
                </div>
            </motion.div>

            {/* Pied de page */}
            <p className="mt-12 text-[10px] font-black uppercase tracking-[0.4em] opacity-20">WEGARD Protocole Civique v2.5.0</p>
        </div>
    );
};

export default ReportSuccess;
