import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Lock, Globe, Database, Terminal } from 'lucide-react';
import Navbar from '../../components/Navbar';

const Whitepaper = () => {
    return (
        <div className="bg-[#071526] text-white min-h-screen font-sans">
            <Navbar />
            <main className="max-w-5xl mx-auto px-6 py-24">
                <div className="mb-20 space-y-4">
                    <span className="text-accent-orange font-black uppercase tracking-[0.3em] text-xs">Documentation du Protocole V2.0</span>
                    <h1 className="text-7xl font-black uppercase tracking-tighter">Livre Blanc</h1>
                    <p className="text-xl text-slate-400 max-w-2xl">L'architecture technique de la confiance civique décentralisée pour le Togo.</p>
                </div>

                <div className="grid md:grid-cols-12 gap-16">
                    <aside className="md:col-span-4 space-y-8 sticky top-32 h-fit">
                        <nav className="space-y-4">
                            {['Résumé Exécutif', 'Architecture Réseau', 'IA & Confidentialité', 'Modèle Économique', 'Gouvernance'].map((item) => (
                                <button key={item} className="block text-left text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">
                                    {item}
                                </button>
                            ))}
                        </nav>
                        <button className="w-full py-4 bg-white/5 border border-white/10 rounded-xl font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                            <FileText size={18} /> Télécharger en PDF
                        </button>
                    </aside>

                    <div className="md:col-span-8 space-y-20">
                        <section className="space-y-8">
                            <h2 className="text-3xl font-black uppercase tracking-tight flex items-center gap-4">
                                <Lock className="text-accent-orange" /> Confidentialité de Niveau Zéro
                            </h2>
                            <p className="text-lg text-slate-400 leading-relaxed">
                                WEGARD utilise des preuves à divulgation nulle de connaissance (ZKP) pour valider l'intégrité des rapports citoyens sans jamais exposer l'identité de l'émetteur. Chaque signalement devient une preuve cryptographique anonyme, protégeant ainsi les citoyens togolais.
                            </p>
                            <div className="p-8 bg-white/5 rounded-3xl border border-white/5 font-mono text-sm text-accent-orange/80">
                                <div className="flex gap-2 mb-2"><Terminal size={14} /> <span>protocole_init.sh</span></div>
                                <code>&gt; vérification_consensus_noeud... [OK]</code><br />
                                <code>&gt; injection_payload_chiffré... [CHIFFRÉ]</code>
                            </div>
                        </section>

                        <section className="space-y-8">
                            <h2 className="text-3xl font-black uppercase tracking-tight flex items-center gap-4">
                                <Database className="text-accent-orange" /> Registre Immuable
                            </h2>
                            <p className="text-lg text-slate-400 leading-relaxed">
                                Toutes les interventions et résolutions sont inscrites sur un registre public auditable, garantissant que les promesses d'amélioration urbaine au Togo sont transformées en faits vérifiables par tous les citoyens.
                            </p>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Whitepaper;
