import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    CheckCircle,
    Clock,
    ShieldCheck,
    Plus,
    Minus,
    BarChart3,
} from 'lucide-react';
import Navbar from '../../components/Navbar';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-[#F8FAFC] text-[#0B1F3A] antialiased selection:bg-[#FF6B00]/30 font-sans">
            <Navbar />

            <main>
                {/* Section Héro */}
                <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-[#0B1F3A]">
                    <div className="absolute inset-0 z-0">
                        <img
                            alt="Paysage urbain de Lomé"
                            className="w-full h-full object-cover opacity-30"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBanKr6P_j-c7xxFwz5XdkNpDvN7CMhKWx9t_fWqnR2L8KTuRoNq5bY66oPu7agRblZxfVhaDF0dI9TIMYwFajASIqlBD53PpXvhrh8UtqOUxuKbtAXNOn4Ub3iOBDh-X9fDDw0Ep0ljiJa82PN0qWoecd35lEUgTeW0PFD3Pn89FkUynlnxVOO8X1gTElX-Q8F4oOLQuxDySnwGUJQmLsFnaSZlfyehEhcIqgcdvOVeFF-1S1ZFx9dNE43BWjyXUIsu3-5EcddIMI"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/10 to-[#0B1F3A]/80"></div>
                    </div>
                    <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white pt-16 pb-20">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF6B00]/20 border border-[#FF6B00]/30 text-[#FF6B00] text-xs font-bold uppercase tracking-[0.2em] mb-8">
                                Plateforme de Transparence Civique
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black leading-[1.05] tracking-tight mb-8">
                                Une ville plus sûre grâce à <br /><span className="text-[#FF6B00]">la confiance absolue.</span>
                            </h1>
                            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
                                WEGARD offre une couche de transparence numérique pour les villes togolaises. Données en temps réel, interventions vérifiées et responsabilité publique.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <button
                                    onClick={() => navigate('/login')}
                                    className="w-full sm:w-auto bg-white text-[#0B1F3A] px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all"
                                >
                                    Découvrir la plateforme
                                </button>
                                <button
                                    onClick={() => navigate('/whitepaper')}
                                    className="w-full sm:w-auto bg-transparent border-2 border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
                                >
                                    Voir le réseau
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Section Activité en Direct */}
                <section className="py-24 bg-[#F8FAFC]">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid lg:grid-cols-12 gap-12">
                            {/* Colonne Carte */}
                            <div className="lg:col-span-8">
                                <div className="flex items-end justify-between mb-8">
                                    <div>
                                        <h2 className="text-[#FF6B00] font-bold uppercase tracking-widest text-xs mb-3">Opérations en temps réel</h2>
                                        <h3 className="text-3xl font-black text-[#0B1F3A]">Activité Urbaine en Direct</h3>
                                    </div>
                                    <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-lg border border-slate-200 shadow-sm">
                                        <span className="relative flex h-2.5 w-2.5">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                                        </span>
                                        <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Système Actif</span>
                                    </div>
                                </div>
                                <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 shadow-2xl bg-slate-100">
                                    <img
                                        alt="Carte de la ville"
                                        className="absolute inset-0 w-full h-full object-cover grayscale opacity-60"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBanKr6P_j-c7xxFwz5XdkNpDvN7CMhKWx9t_fWqnR2L8KTuRoNq5bY66oPu7agRblZxfVhaDF0dI9TIMYwFajASIqlBD53PpXvhrh8UtqOUxuKbtAXNOn4Ub3iOBDh-X9fDDw0Ep0ljiJa82PN0qWoecd35lEUgTeW0PFD3Pn89FkUynlnxVOO8X1gTElX-Q8F4oOLQuxDySnwGUJQmLsFnaSZlfyehEhcIqgcdvOVeFF-1S1ZFx9dNE43BWjyXUIsu3-5EcddIMI"
                                    />

                                    {/* Marqueurs Carte */}
                                    <div className="absolute top-[30%] left-[25%] group cursor-pointer">
                                        <div className="relative">
                                            <div className="absolute inset-0 w-4 h-4 bg-[#FF6B00] rounded-full animate-ping opacity-50"></div>
                                            <div className="relative w-4 h-4 bg-[#FF6B00] rounded-full shadow-lg"></div>
                                        </div>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover:opacity-100 transition-all scale-95 group-hover:scale-100 pointer-events-none">
                                            <div className="bg-[#0B1F3A] text-white p-3 rounded-lg shadow-xl text-xs whitespace-nowrap border border-white/10">
                                                <p className="font-bold mb-1">Zone 14 : Maintenance</p>
                                                <p className="text-slate-400">Technicien en déplacement</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="absolute top-[55%] left-[60%] group cursor-pointer">
                                        <div className="relative">
                                            <div className="absolute inset-0 w-4 h-4 bg-[#0B1F3A] rounded-full animate-ping opacity-50"></div>
                                            <div className="relative w-4 h-4 bg-[#0B1F3A] rounded-full shadow-lg"></div>
                                        </div>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover:opacity-100 transition-all scale-95 group-hover:scale-100 pointer-events-none">
                                            <div className="bg-[#0B1F3A] text-white p-3 rounded-lg shadow-xl text-xs whitespace-nowrap border border-white/10">
                                                <p className="font-bold mb-1">Zone Santé Publique</p>
                                                <p className="text-slate-400">Optimisation des capteurs</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="absolute top-[40%] left-[80%] group cursor-pointer">
                                        <div className="relative">
                                            <div className="absolute inset-0 w-4 h-4 bg-[#FF6B00] rounded-full animate-ping opacity-50"></div>
                                            <div className="relative w-4 h-4 bg-[#FF6B00] rounded-full shadow-lg"></div>
                                        </div>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover:opacity-100 transition-all scale-95 group-hover:scale-100 pointer-events-none">
                                            <div className="bg-[#0B1F3A] text-white p-3 rounded-lg shadow-xl text-xs whitespace-nowrap border border-white/10">
                                                <p className="font-bold mb-1">Réparation Éclairage Public</p>
                                                <p className="text-slate-400">Intervention en cours</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Contrôles Zoom */}
                                    <div className="absolute bottom-6 right-6 flex flex-col gap-2">
                                        <button className="w-10 h-10 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-[#0B1F3A] shadow-lg hover:bg-slate-50 transition-colors">
                                            <Plus size={18} />
                                        </button>
                                        <button className="w-10 h-10 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-[#0B1F3A] shadow-lg hover:bg-slate-50 transition-colors">
                                            <Minus size={18} />
                                        </button>
                                    </div>

                                    {/* Badge Secteur */}
                                    <div className="absolute top-6 left-6 bg-[#0B1F3A]/90 backdrop-blur-md p-4 rounded-xl text-white border border-white/10 shadow-2xl">
                                        <p className="text-[10px] uppercase font-black tracking-widest text-[#FF6B00] mb-1">Secteur actuel</p>
                                        <p className="text-sm font-bold">Centre-Ville de Lomé</p>
                                    </div>
                                </div>
                            </div>

                            {/* Fil d'Activité */}
                            <div className="lg:col-span-4">
                                <div className="mb-8">
                                    <h3 className="text-2xl font-black text-[#0B1F3A] mb-2">Récemment Résolu</h3>
                                    <p className="text-sm text-slate-500 font-medium">Interventions vérifiées et terminées</p>
                                </div>
                                <div className="space-y-4">
                                    {/* Carte 1 */}
                                    <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-[#FF6B00]/30 transition-all shadow-sm">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5">
                                                <CheckCircle size={14} />
                                                Réparé
                                            </span>
                                            <span className="text-[11px] font-bold text-slate-400 uppercase">Il y a 3 min</span>
                                        </div>
                                        <h4 className="text-lg font-black text-[#0B1F3A] mb-2">Lampadaire #9822</h4>
                                        <p className="text-sm text-slate-600 leading-relaxed mb-4">Remplacement de la photocellule au carrefour Bd du 13 Janvier et Rue de la Gare.</p>
                                        <div className="flex items-center gap-2 py-2 px-3 bg-slate-50 rounded-lg border border-slate-100">
                                            <Clock size={14} className="text-slate-400" />
                                            <span className="text-xs font-bold text-[#0B1F3A]">Temps de résolution : 28 min</span>
                                        </div>
                                    </div>

                                    {/* Carte 2 */}
                                    <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-[#FF6B00]/30 transition-all shadow-sm">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5">
                                                <CheckCircle size={14} />
                                                Réparé
                                            </span>
                                            <span className="text-[11px] font-bold text-slate-400 uppercase">Il y a 18 min</span>
                                        </div>
                                        <h4 className="text-lg font-black text-[#0B1F3A] mb-2">Fuite d'eau potable</h4>
                                        <p className="text-sm text-slate-600 leading-relaxed mb-4">Capteur de pression souterrain a déclenché le colmatage rapide de la vanne à Bè.</p>
                                        <div className="flex items-center gap-2 py-2 px-3 bg-slate-50 rounded-lg border border-slate-100">
                                            <Clock size={14} className="text-slate-400" />
                                            <span className="text-xs font-bold text-[#0B1F3A]">Temps de résolution : 1h 14min</span>
                                        </div>
                                    </div>

                                    {/* Carte 3 (atténuée) */}
                                    <div className="bg-white/60 p-6 rounded-2xl border border-slate-100 opacity-70">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="px-3 py-1 rounded-full bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5">
                                                <CheckCircle size={14} />
                                                Réparé
                                            </span>
                                            <span className="text-[11px] font-bold text-slate-400 uppercase">Il y a 42 min</span>
                                        </div>
                                        <h4 className="text-lg font-black text-[#0B1F3A] mb-2">Nid-de-poule rebouché</h4>
                                        <p className="text-sm text-slate-600 leading-relaxed mb-4">Intervention rapide sur la route nationale N1, sortie Agoè. Circulation rétablie.</p>
                                        <div className="flex items-center gap-2 py-2 px-3 bg-slate-50 rounded-lg border border-slate-100">
                                            <Clock size={14} className="text-slate-400" />
                                            <span className="text-xs font-bold text-[#0B1F3A]">Temps de résolution : 12 min</span>
                                        </div>
                                    </div>
                                </div>
                                <button className="w-full mt-6 py-4 text-sm font-bold text-[#0B1F3A] border-2 border-slate-200 rounded-xl hover:bg-white hover:border-[#0B1F3A] transition-all flex items-center justify-center gap-2">
                                    Voir l'historique complet
                                    <ArrowRight size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section Notre Engagement */}
                <section className="py-24 bg-[#0B1F3A] text-white overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex flex-col lg:flex-row gap-20 items-center">
                            <div className="lg:w-1/2">
                                <h2 className="text-[#FF6B00] font-bold uppercase tracking-[0.2em] text-sm mb-6">Notre Engagement</h2>
                                <h3 className="text-4xl md:text-5xl font-black mb-10 leading-tight">
                                    Des villes togolaises transparentes et responsables.
                                </h3>
                                <div className="space-y-8">
                                    <div className="flex gap-5">
                                        <div className="shrink-0 size-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FF6B00]">
                                            <ShieldCheck size={28} />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold mb-2">Vérifiabilité Citoyenne</h4>
                                            <p className="text-slate-400 leading-relaxed">Chaque intervention publique est signée numériquement et visible par tous les citoyens en temps réel.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-5">
                                        <div className="shrink-0 size-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FF6B00]">
                                            <BarChart3 size={28} />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold mb-2">Gestion Automatisée</h4>
                                            <p className="text-slate-400 leading-relaxed">Notre système oriente automatiquement les équipes de maintenance en fonction des données terrain, réduisant les délais de 40%.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="lg:w-1/2 relative">
                                <div className="rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/5">
                                    <img
                                        alt="Centre de contrôle"
                                        className="w-full aspect-[4/3] object-cover"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUFAO74ZjJRzWJAmh25BaLb6fJ7tOLCHcxWffqRMiR8aq5Y8mPQx3aK07CvWYiaFYFHzBWs3LFxo5fBc26nAg1IJLIuKc6ISaGH3U0M1zYUxMiqAyiqB7pRNc2Mvsjlm06E3s_TlMRrL6tzfOZq4makDAs-kLVKj3EcTqWw_QTjQsyAAtFYcCyFTTLwmefWQo_Stl_y7XxcrH8CgIJX5vKPKL7ydtOAUcTiqZBF11LeyVC87hLwxfXnRSMrocI0XpAxMWKnwle14E"
                                    />
                                </div>
                                <div className="absolute -bottom-10 -left-10 bg-[#FF6B00] p-8 rounded-3xl shadow-2xl max-w-[280px]">
                                    <p className="text-white text-4xl font-black mb-1 tracking-tighter">99.8%</p>
                                    <p className="text-white/80 text-xs font-bold uppercase tracking-wider">Satisfaction des citoyens sur les délais d'intervention</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section Appel à l'Action */}
                <section className="py-24 bg-white">
                    <div className="max-w-4xl mx-auto px-6 text-center">
                        <h2 className="text-4xl md:text-5xl font-black text-[#0B1F3A] mb-8">Prêt à moderniser votre commune ?</h2>
                        <p className="text-xl text-slate-500 mb-12 font-medium">Rejoignez le réseau grandissant de villes togolaises qui utilisent WEGARD pour bâtir la confiance et l'efficacité.</p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <button
                                onClick={() => navigate('/login')}
                                className="w-full sm:w-auto bg-[#0B1F3A] text-white px-10 py-5 rounded-2xl font-bold text-xl hover:shadow-2xl transition-all hover:-translate-y-1"
                            >
                                Commencer aujourd'hui
                            </button>
                            <button className="w-full sm:w-auto bg-slate-100 text-[#0B1F3A] px-10 py-5 rounded-2xl font-bold text-xl hover:bg-slate-200 transition-all">
                                Contacter l'équipe
                            </button>
                        </div>
                    </div>
                </section>
            </main>

            {/* Pied de page */}
            <footer className="bg-slate-50 pt-20 pb-12 border-t border-slate-200">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
                        <div className="col-span-2">
                            <div className="flex items-center gap-2 mb-8">
                                <div className="size-7 bg-[#0B1F3A] text-white flex items-center justify-center rounded">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 48 48">
                                        <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path>
                                    </svg>
                                </div>
                                <span className="text-[#0B1F3A] text-xl font-black tracking-tighter">WEGARD</span>
                            </div>
                            <p className="text-slate-500 font-medium max-w-xs mb-8">
                                La plateforme de transparence urbaine et de gestion civique intelligente pour le Togo.
                            </p>
                        </div>
                        <div>
                            <h6 className="font-bold text-[#0B1F3A] mb-6">Services</h6>
                            <ul className="space-y-4 text-slate-500 text-sm font-semibold">
                                <li><a className="hover:text-[#FF6B00] transition-colors cursor-pointer">Voirie</a></li>
                                <li><a className="hover:text-[#FF6B00] transition-colors cursor-pointer">Éclairage Public</a></li>
                                <li><a className="hover:text-[#FF6B00] transition-colors cursor-pointer">Eau & Assainissement</a></li>
                            </ul>
                        </div>
                        <div>
                            <h6 className="font-bold text-[#0B1F3A] mb-6">Société</h6>
                            <ul className="space-y-4 text-slate-500 text-sm font-semibold">
                                <li><a onClick={() => navigate('/mission')} className="hover:text-[#FF6B00] transition-colors cursor-pointer">À propos</a></li>
                                <li><a onClick={() => navigate('/mission')} className="hover:text-[#FF6B00] transition-colors cursor-pointer">Mission</a></li>
                                <li><a className="hover:text-[#FF6B00] transition-colors cursor-pointer">Carrières</a></li>
                            </ul>
                        </div>
                        <div>
                            <h6 className="font-bold text-[#0B1F3A] mb-6">Légal</h6>
                            <ul className="space-y-4 text-slate-500 text-sm font-semibold">
                                <li><a className="hover:text-[#FF6B00] transition-colors cursor-pointer">Confidentialité</a></li>
                                <li><a className="hover:text-[#FF6B00] transition-colors cursor-pointer">Conditions</a></li>
                                <li><a className="hover:text-[#FF6B00] transition-colors cursor-pointer">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-200 gap-6">
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">© 2024 WEGARD Technologies Civiques S.A.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
