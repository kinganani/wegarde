import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    Send,
    MessageSquare,
    Shield,
    CheckCircle2,
    X,
    Info,
    AlertTriangle,
    MapPin,
    Calendar,
    Eye,
    EyeOff
} from 'lucide-react';
import { RootState, AppDispatch } from '../../../app/store';
import { setDescription, setAnonymity, resetReport } from '../reportSlice';
import { reportIncident } from '../incidentsSlice';
import { supabase } from '../../../lib/supabase';

const ReportStep3 = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const { id_type, latitude, longitude, adresse, description, isAnonymous, images } = useSelector((state: RootState) => state.report);
    const { loading, error } = useSelector((state: RootState) => state.incidents);
    const [localDescription, setLocalDescription] = useState(description);

    const handleSubmit = async () => {
        const resultAction = await dispatch(reportIncident({
            id_type: id_type!,
            latitude,
            longitude,
            adresse,
            description: localDescription,
            anonymat: isAnonymous,
            titre: "Signalement Citoyen", // Default title
            statut: 'nouveau',
            score_credibilite: 0,
            date_heure_signalement: new Date().toISOString(),
            date_derniere_maj: new Date().toISOString()
        }));

        if (reportIncident.fulfilled.match(resultAction)) {
            const createdIncident = resultAction.payload;
            
            // Link images (preuves) to the incident
            if (images.length > 0) {
                const preuves = images.map(url => ({
                    id_signalement: createdIncident.id_signalement,
                    type: 'photo',
                    chemin_fichier: url,
                    date_creation: new Date().toISOString()
                }));

                const { error: preuveError } = await supabase
                    .from('preuve')
                    .insert(preuves);

                if (preuveError) {
                    console.error('Error linking evidences:', preuveError);
                    // We don't block the success flow, but log the error
                }
            }

            dispatch(resetReport());
            navigate('/report/success');
        }
    };

    return (
        <div className="bg-[#071526] text-white min-h-screen flex flex-col font-sans transition-all selection:bg-accent-orange/30 overflow-x-hidden">
            {/* Tactical Header */}
            <header className="flex items-center justify-between px-4 sm:px-8 lg:px-12 h-20 border-b border-white/5 bg-[#071526]/80 backdrop-blur-xl sticky top-0 z-50">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3 cursor-pointer group" onClick={() => navigate('/pro/dashboard')}>
                        <div className="size-8 bg-accent-orange p-1.5 rounded-xl text-white shadow-glow-orange group-hover:rotate-12 transition-transform shrink-0">
                            <svg fill="none" viewBox="0 0 48 48"><path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path></svg>
                        </div>
                        <h2 className="text-lg sm:text-xl font-black uppercase tracking-tighter">WEGARD</h2>
                    </div>
                </div>
            </header>

            <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 sm:py-12 flex flex-col gap-8">
                {/* Progress Header */}
                <div className="w-full space-y-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-emerald-500 mb-2">
                                <CheckCircle2 size={14} />
                                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Étape 2 Terminée</span>
                            </div>
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tightest uppercase mb-1">Détails Finalisation</h1>
                            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] sm:text-xs">Étape 3 : Description & Confirmation</p>
                        </div>
                        <div className="flex flex-col items-start md:items-end gap-2 w-full md:w-auto">
                            <div className="flex justify-between w-full md:w-64">
                                <span className="text-[10px] font-black text-accent-orange uppercase tracking-widest">TRANSMISSION</span>
                                <span className="text-[10px] font-black text-slate-500">99%</span>
                            </div>
                            <div className="h-1.5 w-full md:w-64 bg-white/5 rounded-full overflow-hidden border border-white/5 flex">
                                <div className="h-full bg-emerald-500 w-2/3" />
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: '33.33%' }}
                                    className="h-full bg-accent-orange shadow-glow-orange border-l border-[#071526]"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8">
                    {/* Description Area */}
                    <div className="glass-dark border border-white/10 p-6 sm:p-8 rounded-[2.5rem] space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="size-10 rounded-xl bg-accent-orange/10 text-accent-orange flex items-center justify-center">
                                <MessageSquare size={20} />
                            </div>
                            <h3 className="text-xl font-black uppercase tracking-tight">Description de l'Incident</h3>
                        </div>

                        <textarea
                            value={localDescription}
                            onChange={(e) => setLocalDescription(e.target.value)}
                            placeholder="Décrivez précisément ce que vous observez (ex: profondeur du nid-de-poule, danger immédiat...)"
                            className="w-full h-40 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm font-medium focus:border-accent-orange transition-all outline-none resize-none placeholder:text-slate-600"
                        />
                    </div>

                    {/* Options Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Anonymity Toggle */}
                        <div
                            onClick={() => dispatch(setAnonymity(!isAnonymous))}
                            className={`p-6 rounded-[2rem] border cursor-pointer transition-all flex items-center justify-between ${isAnonymous ? 'bg-accent-orange/10 border-accent-orange' : 'bg-white/5 border-white/5'}`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`size-12 rounded-2xl flex items-center justify-center ${isAnonymous ? 'bg-accent-orange text-white' : 'bg-white/10 text-slate-400'}`}>
                                    {isAnonymous ? <EyeOff size={24} /> : <Eye size={24} />}
                                </div>
                                <div>
                                    <p className="text-sm font-black uppercase tracking-tight">Signaler Anonymement</p>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase">Masquer votre identité réelle</p>
                                </div>
                            </div>
                            <div className={`size-6 rounded-full border-2 flex items-center justify-center ${isAnonymous ? 'border-accent-orange' : 'border-white/20'}`}>
                                {isAnonymous && <div className="size-3 bg-accent-orange rounded-full" />}
                            </div>
                        </div>

                        {/* Summary Widget */}
                        <div className="p-6 rounded-[2rem] bg-white/5 border border-white/5 space-y-4">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Résumé du déploiement</h4>
                            <div className="flex items-center gap-3">
                                <MapPin size={14} className="text-accent-orange" />
                                <span className="text-xs font-bold truncate">{adresse || "Position détectée"}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Shield size={14} className="text-accent-orange" />
                                <span className="text-xs font-bold">Preuves : {images.length} fichier(s)</span>
                            </div>
                        </div>
                    </div>

                    {error && (
                        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center gap-3 animate-shake">
                            <AlertTriangle size={20} />
                            <p className="text-sm font-bold">{error}</p>
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        onClick={handleSubmit}
                        disabled={loading || !localDescription.trim()}
                        className={`h-20 w-full rounded-[2.5rem] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-4 shadow-2xl ${loading || !localDescription.trim() ? 'bg-white/5 text-slate-600 cursor-not-allowed' : 'bg-accent-orange text-white hover:scale-[1.02] shadow-glow-orange'}`}
                    >
                        {loading ? <RefreshCw className="animate-spin" size={24} /> : <><Send size={24} /> ENVOYER LE SIGNALEMENT</>}
                    </button>
                </div>
            </main>
        </div>
    );
};

const RefreshCw = ({ className, size }: { className?: string, size?: number }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
        <path d="M16 16h5v5" />
    </svg>
);

export default ReportStep3;
