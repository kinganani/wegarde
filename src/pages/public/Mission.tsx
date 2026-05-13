import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    CheckCircle,
    Bell,
    ArrowLeft,
    ArrowRight,
    Sparkles,
    Shield
} from 'lucide-react';
import Navbar from '../../components/Navbar';

const Mission = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-[#0B1F3A] text-white min-h-screen font-sans flex flex-col">
            <Navbar />

            <main className="flex-1 max-w-7xl mx-auto w-full px-6 lg:px-12 py-16 lg:py-24">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

                    {/* Colonne Gauche — Contenu */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-10 pt-8"
                    >
                        {/* Badge Mission */}
                        <div className="flex items-center gap-4">
                            <span className="text-[11px] font-black uppercase tracking-[0.15em] bg-white/10 border border-white/10 text-white px-4 py-2 rounded-full">
                                Notre Mission
                            </span>
                            <div className="flex items-center gap-2">
                                <div className="size-3 rounded-full bg-[#FF6B00]"></div>
                                <div className="size-3 rounded-full bg-[#FF6B00]"></div>
                                <div className="size-3 rounded-full bg-[#FF6B00]"></div>
                            </div>
                        </div>

                        {/* Titre */}
                        <div className="space-y-6">
                            <h1 className="text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight">
                                Rendre la ville<br />
                                <span className="text-[#FF6B00] italic">plus transparente</span>
                            </h1>
                            <p className="text-lg text-slate-400 leading-relaxed max-w-lg">
                                WEGARD est une plateforme civique qui connecte les citoyens à leur municipalité. Signalez un incident urbain — nid-de-poule, éclairage défaillant, dépôt sauvage — et suivez sa résolution en temps réel, de l'enregistrement à l'intervention finale.
                            </p>
                        </div>

                        {/* Carte Notification */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center gap-4 max-w-md">
                            <div className="size-12 rounded-xl bg-[#FF6B00]/15 flex items-center justify-center text-[#FF6B00] shrink-0">
                                <Bell size={22} />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-white">Notifications en temps réel</h4>
                                <p className="text-xs text-slate-400 mt-0.5">Soyez alerté dès qu'un technicien est assigné à votre signalement.</p>
                            </div>
                        </div>

                        {/* Boutons CTA */}
                        <div className="flex items-center gap-6 pt-4">
                            <button
                                onClick={() => navigate('/signup')}
                                className="bg-[#FF6B00] hover:bg-[#E66000] text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-orange-500/20 active:scale-95 hover:-translate-y-0.5"
                            >
                                Commencer
                            </button>
                            <button
                                onClick={() => navigate('/')}
                                className="flex items-center gap-2 text-slate-400 hover:text-white font-semibold transition-colors"
                            >
                                <ArrowLeft size={18} /> Retour à l'accueil
                            </button>
                        </div>
                    </motion.div>

                    {/* Colonne Droite — Cycle de vie d'un incident */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-6"
                    >
                        {/* Carte Lifecycle */}
                        <div className="bg-[#0E2A4A] border border-white/10 rounded-3xl p-8 space-y-8 shadow-2xl">
                            {/* En-tête */}
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-black tracking-tight">Cycle de Vie d'un Incident</h3>
                                <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-full border border-emerald-500/20">
                                    <span className="size-2 bg-emerald-500 rounded-full animate-pulse"></span>
                                    Suivi en Direct
                                </span>
                            </div>

                            {/* Timeline */}
                            <div className="space-y-0">
                                {/* Étape 1 : Signalé */}
                                <div className="flex gap-5">
                                    <div className="flex flex-col items-center">
                                        <div className="size-10 rounded-full bg-[#FF6B00] flex items-center justify-center text-white shrink-0">
                                            <CheckCircle size={20} />
                                        </div>
                                        <div className="w-0.5 h-16 bg-[#FF6B00]/40 my-1"></div>
                                    </div>
                                    <div className="pb-6">
                                        <h4 className="text-base font-bold text-white">Signalé</h4>
                                        <p className="text-sm text-slate-400 mt-0.5">Incident enregistré et géolocalisé via GPS</p>
                                        <p className="text-xs font-bold text-[#FF6B00] mt-2 uppercase tracking-wider">10h04 · 12 Oct</p>
                                    </div>
                                </div>

                                {/* Étape 2 : Assigné */}
                                <div className="flex gap-5">
                                    <div className="flex flex-col items-center">
                                        <div className="size-10 rounded-full bg-[#FF6B00] flex items-center justify-center text-white shrink-0">
                                            <CheckCircle size={20} />
                                        </div>
                                        <div className="w-0.5 h-16 bg-[#FF6B00]/40 my-1"></div>
                                    </div>
                                    <div className="pb-6">
                                        <h4 className="text-base font-bold text-white">Assigné</h4>
                                        <p className="text-sm text-slate-400 mt-0.5">Dispatché à l'équipe de maintenance municipale #4</p>
                                        <p className="text-xs font-bold text-[#FF6B00] mt-2 uppercase tracking-wider">11h45 · 12 Oct</p>
                                    </div>
                                </div>

                                {/* Étape 3 : Résolu */}
                                <div className="flex gap-5">
                                    <div className="flex flex-col items-center">
                                        <div className="size-10 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0">
                                            <Sparkles size={20} />
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-base font-bold text-white">Résolu</h4>
                                        <p className="text-sm text-slate-400 mt-0.5">Intervention terminée. Consultez les résultats sur site.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Preuve de Résolution */}
                            <div className="bg-white/5 border border-white/5 rounded-2xl p-4 flex items-center gap-4">
                                <div className="size-14 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0 overflow-hidden">
                                    <img
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1ILgGZYu5f1kbQ2l8Zl4jey-0JC_x2J56qzYp_e29DKniTBrjCDbPVP5KlP75Nss5csVTNn2cCbAktpW7JIkNKW5phnB_z_mPAXDP9aeKMmie4Y7-djGyiuTeNS58UCb6ggG6QIsf3aa1aG0r2x60YT8jEy7Hp0Fgb8XuXX8beRKt0Gv1XoBI3b1TDZja5-DEkMn_oNPaEE1k2nb76TErj8EaQntvOIR5jPkpXvy0XjvaKLWJpI6QXMUSk4L9uYeZNMot-VmKEI8"
                                        alt="Preuve de résolution"
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Preuve de Résolution</p>
                                    <p className="text-sm text-slate-300 italic mt-0.5">"Nid-de-poule rebouché et scellé."</p>
                                </div>
                            </div>

                            {/* Barre de progression */}
                            <div className="space-y-3">
                                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Progression de la Résolution</h4>
                                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: '100%' }}
                                        transition={{ duration: 2, delay: 0.5, ease: 'easeOut' }}
                                        className="h-full bg-[#FF6B00] rounded-full"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Image de preuve */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                            className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl aspect-[16/10]"
                        >
                            <img
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUFAO74ZjJRzWJAmh25BaLb6fJ7tOLCHcxWffqRMiR8aq5Y8mPQx3aK07CvWYiaFYFHzBWs3LFxo5fBc26nAg1IJLIuKc6ISaGH3U0M1zYUxMiqAyiqB7pRNc2Mvsjlm06E3s_TlMRrL6tzfOZq4makDAs-kLVKj3EcTqWw_QTjQsyAAtFYcCyFTTLwmefWQo_Stl_y7XxcrH8CgIJX5vKPKL7ydtOAUcTiqZBF11LeyVC87hLwxfXnRSMrocI0XpAxMWKnwle14E"
                                alt="Incident résolu"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/60 to-transparent"></div>
                            <div className="absolute bottom-6 right-6 size-14 rounded-full bg-[#FF6B00] flex items-center justify-center text-white shadow-lg shadow-orange-500/40">
                                <Shield size={24} />
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-white/5 py-8 px-6 lg:px-12">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-slate-500 font-medium">© MK WEGARD Technologies Civiques. Tous droits réservés.</p>
                    <div className="flex items-center gap-8">
                        <a href="#" className="text-xs text-slate-500 hover:text-white transition-colors font-medium">Politique de confidentialité</a>
                        <a href="#" className="text-xs text-slate-500 hover:text-white transition-colors font-medium">Conditions d'utilisation</a>
                        <a href="#" className="text-xs text-slate-500 hover:text-white transition-colors font-medium">Politique des cookies</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Mission;
