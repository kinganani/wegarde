import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Mail,
    Phone,
    MapPin,
    Send,
    ShieldCheck,
    MessageSquare,
    Globe,
    Clock,
    CheckCircle2,
    ArrowRight
} from 'lucide-react';
import Navbar from '../../components/Navbar';

const Contact = () => {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        subject: 'General Inquiry',
        message: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    return (
        <div className="bg-[#071526] text-white min-h-screen flex flex-col font-sans selection:bg-accent-orange/30">
            <Navbar />

            <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 py-12 sm:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

                    {/* Left Side: Info & Visuals */}
                    <div className="space-y-12">
                        <div className="space-y-6">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.4em] text-accent-orange"
                            >
                                <MessageSquare size={14} /> Contactez l'Équipe WEGARD
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-5xl sm:text-7xl font-black uppercase tracking-tightest leading-none bg-gradient-to-br from-white via-white to-slate-600 bg-clip-text text-transparent"
                            >
                                Restons en <br /> Contact.
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-slate-500 font-medium text-lg leading-relaxed max-w-lg"
                            >
                                Vous avez des questions sur le protocole WEGARD ou souhaitez collaborer ? Nos opérateurs sont à votre écoute.
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {[
                                { icon: Mail, label: 'Email', value: 'contact@wegard.io', color: 'text-blue-500' },
                                { icon: Phone, label: 'Téléphone', value: '+228 90 00 00 00', color: 'text-accent-orange' },
                                { icon: MapPin, label: 'Siège', value: 'Lomé, Togo', color: 'text-emerald-500' },
                                { icon: Clock, label: 'Disponibilité', value: '24/7 Monitoring', color: 'text-purple-500' },
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.3 + i * 0.1 }}
                                    className="glass-dark border border-white/5 p-6 rounded-3xl group hover:border-white/10 transition-all"
                                >
                                    <div className={`size-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 ${item.color} group-hover:scale-110 transition-transform`}>
                                        <item.icon size={20} />
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">{item.label}</p>
                                    <p className="text-sm font-bold text-white transition-colors">{item.value}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Tactical Support Badge */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="bg-accent-orange/5 border border-accent-orange/10 p-8 rounded-[2.5rem] relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 size-32 bg-accent-orange/10 blur-3xl -translate-y-12 translate-x-12"></div>
                            <div className="flex items-start gap-6 relative z-10">
                                <div className="size-12 rounded-2xl bg-accent-orange flex items-center justify-center text-white shadow-glow-orange shrink-0">
                                    <ShieldCheck size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-black uppercase tracking-tight mb-2">Support Prioritaire</h4>
                                    <p className="text-xs text-slate-400 font-medium leading-relaxed italic">
                                        "Les signalements d'urgence doivent être effectués via le centre de commande pro pour un traitement en moins de 15 minutes."
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Side: Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass-dark border border-white/10 rounded-[3rem] p-8 sm:p-12 shadow-4xl relative"
                    >
                        {isSubmitted ? (
                            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20">
                                <div className="size-24 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 animate-bounce">
                                    <CheckCircle2 size={48} />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-black uppercase tracking-tight">Signal Transmis</h3>
                                    <p className="text-slate-500 text-sm font-medium">Merci, votre message est en cours d'analyse <br /> par nos services.</p>
                                </div>
                                <button
                                    onClick={() => setIsSubmitted(false)}
                                    className="text-[10px] font-black uppercase tracking-widest text-accent-orange hover:text-white transition-colors"
                                >
                                    Envoyer un autre message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Nom Complet</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="Ex: Koffi Mensah"
                                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-accent-orange/50 outline-none transition-all placeholder:text-slate-700"
                                            value={formState.name}
                                            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Email de Contact</label>
                                        <input
                                            required
                                            type="email"
                                            placeholder="koffi@example.com"
                                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-accent-orange/50 outline-none transition-all placeholder:text-slate-700"
                                            value={formState.email}
                                            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Sujet</label>
                                        <select
                                            className="w-full bg-[#0c213c] border border-white/5 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-accent-orange/50 outline-none transition-all appearance-none cursor-pointer"
                                            value={formState.subject}
                                            onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                                        >
                                            <option>Demande Générale</option>
                                            <option>Partenariat Municipal</option>
                                            <option>Support Technique</option>
                                            <option>Presse & Media</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Message</label>
                                        <textarea
                                            required
                                            rows={5}
                                            placeholder="Détaillez votre demande ici..."
                                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-accent-orange/50 outline-none transition-all placeholder:text-slate-700 resize-none"
                                            value={formState.message}
                                            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full h-16 bg-accent-orange text-white rounded-3xl font-black uppercase tracking-widest text-xs shadow-glow-orange hover:translate-y-[-5px] transition-all flex items-center justify-center gap-4 group overflow-hidden relative"
                                >
                                    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-[-15deg]"></div>
                                    <span className="relative z-10">Transmettre le Signal</span>
                                    <Send size={18} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>

                {/* Footer Disclaimer */}
                <div className="mt-20 flex flex-col items-center gap-8 border-t border-white/5 pt-12">
                    <div className="flex items-center gap-8 opacity-40">
                        <Globe size={24} />
                        <ShieldCheck size={24} />
                        <Send size={24} />
                    </div>
                    <p className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-600 text-center">
                        WEGARD Global Operations • Sécurisé par Protocole de Cryptage Militaire
                    </p>
                </div>
            </main>

            <style>{`
                .tracking-tightest { letter-spacing: -0.05em; }
                .glass-dark { background: rgba(12, 33, 60, 0.4); backdrop-filter: blur(20px); }
            `}</style>
        </div>
    );
};

export default Contact;
