import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ChevronRight,
    MapPin,
    ShieldCheck,
    Share2,
    Lock,
    Users,
    AlertCircle,
    HardHat,
    Clock,
    UserCircle2,
    Facebook,
    Linkedin,
    Twitter,
    ArrowLeft
} from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import ProNavbar from '../../components/ProNavbar';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../app/store';
import { fetchIncidentById, updateIncidentStatus } from '../../features/incidents/incidentsSlice';
import { voteIncident, fetchComments, postComment } from '../../features/community/communitySlice';
import { ThumbsUp, ThumbsDown, MessageSquare, Send, CheckCircle2, RefreshCw } from 'lucide-react';

const IncidentDetail = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const dispatch = useDispatch<AppDispatch>();

    const { items: incidents, loading: incidentLoading } = useSelector((state: RootState) => state.incidents);
    const { loading: communityLoading, comments } = useSelector((state: RootState) => state.community);

    const [commentText, setCommentText] = React.useState('');
    const realIncident = incidents.find(i => i.id_signalement.toString() === id);

    React.useEffect(() => {
        if (id) {
            dispatch(fetchIncidentById(id));
            dispatch(fetchComments(parseInt(id)));
        }
    }, [dispatch, id]);

    const handlePostComment = () => {
        if (id && commentText.trim()) {
            dispatch(postComment({ id_signalement: parseInt(id), commentaire: commentText }));
            setCommentText('');
        }
    };

    if (incidentLoading && !realIncident) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-[#071526]">
                <div className="size-12 border-4 border-accent-orange border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!realIncident) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-[#071526] text-white">
                <AlertCircle size={48} className="text-red-500 mb-4" />
                <h2 className="text-2xl font-black uppercase">Incident non trouvé</h2>
                <button onClick={() => navigate(-1)} className="mt-4 px-6 py-2 bg-white/10 rounded-xl font-bold uppercase">Retour</button>
            </div>
        );
    }

    const incident = {
        id: realIncident.id_signalement,
        title: realIncident.titre,
        location: realIncident.adresse || `${realIncident.latitude.toFixed(4)}°, ${realIncident.longitude.toFixed(4)}°`,
        status: realIncident.statut.toUpperCase(),
        source: realIncident.anonymat ? 'Citoyen Anonyme' : 'Membre Vérifié',
        trustScore: realIncident.score_credibilite || 0,
        description: realIncident.description,
        preuves: realIncident.preuve || [],
        agency: {
            name: 'Wegarde Protocol',
            units: 1,
            priority: realIncident.priorite || 'LOW'
        },
        timeline: [
            { status: 'Signalement Enregistré', time: new Date(realIncident.date_heure_signalement).toLocaleTimeString(), desc: realIncident.description || 'Pas de description.', active: true, icon: Clock },
        ]
    };

    return (
        <div className="flex bg-[#071526] min-h-screen text-white overflow-hidden">
            <Sidebar activeTab="dashboard" />

            <main className="flex-1 ml-0 lg:ml-64 xl:ml-72 flex flex-col overflow-y-auto no-scrollbar transition-all duration-300">
                <ProNavbar />

                <div className="p-4 sm:p-10 flex flex-col">
                    {/* Header / Breadcrumbs */}
                    <header className="mb-12">
                        <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-8 overflow-x-auto no-scrollbar whitespace-nowrap">
                            <span>Home</span> <ChevronRight size={12} className="text-slate-700" />
                            <span>Public Incidents</span> <ChevronRight size={12} className="text-slate-700" />
                            <span className="text-slate-300">Incident #{incident.id}</span>
                        </nav>

                        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
                            <div className="space-y-4">
                                <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tightest leading-[0.9] bg-gradient-to-br from-white via-white to-slate-600 bg-clip-text text-transparent max-w-4xl">
                                    {incident.title}
                                </h1>
                                <div className="flex flex-wrap items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                                    <span className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5"><AlertCircle size={14} className="text-accent-orange" /> #{incident.id}</span>
                                    <span className="flex items-center gap-2"><MapPin size={14} /> {incident.location}</span>
                                    <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-emerald-500" /> {incident.source}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 self-start lg:self-center">
                                <div className="px-6 py-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-black uppercase tracking-[0.3em] rounded-full flex items-center gap-3">
                                    <div className="size-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div> {incident.status}
                                </div>
                                <button className="size-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all text-slate-400">
                                    <Share2 size={20} />
                                </button>
                            </div>
                        </div>
                    </header>


                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                        {/* Left Column (8 cols) */}
                        <div className="xl:col-span-8 space-y-8">
                            
                            {/* Evidence Gallery */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between px-2">
                                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                        <ShieldCheck size={14} className="text-accent-orange" /> Preuves Photographiques ({incident.preuves.length})
                                    </h3>
                                </div>

                                {incident.preuves.length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {incident.preuves.map((p: any, idx: number) => (
                                            <motion.div 
                                                key={idx}
                                                whileHover={{ scale: 1.02 }}
                                                className={`relative rounded-[2.5rem] overflow-hidden border border-white/10 bg-[#0c213c] group shadow-xl ${idx === 0 ? 'md:col-span-2 aspect-video' : 'aspect-square'}`}
                                            >
                                                <img 
                                                    src={p.chemin_fichier} 
                                                    alt={`Preuve ${idx + 1}`}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                />
                                                <div className="absolute top-6 left-6">
                                                    <div className="px-4 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-[8px] font-black uppercase tracking-widest">
                                                        VUE #{idx + 1} • AUTHENTIFIÉE
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="aspect-video rounded-[3rem] border border-dashed border-white/10 flex flex-col items-center justify-center text-slate-600 bg-white/[0.01]">
                                        <AlertCircle size={48} className="mb-4 opacity-20" />
                                        <p className="text-[10px] font-black uppercase tracking-widest">Aucune image disponible</p>
                                    </div>
                                )}
                            </div>

                            {/* Description Card */}
                            <div className="glass-dark border border-white/10 rounded-[3rem] p-8 sm:p-10">
                                <h2 className="text-xl font-black uppercase tracking-tight mb-6">Description de l'incident</h2>
                                <p className="text-slate-400 font-medium leading-relaxed italic">
                                    "{incident.description || "Aucune description fournie par le citoyen."}"
                                </p>
                            </div>

                            {/* Community Validation Card */}
                            <div className="glass-dark border border-white/10 rounded-[3rem] p-8 sm:p-10 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8">
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500 flex items-center gap-2">
                                        <ShieldCheck size={14} /> Trust Score: {incident.trustScore}%
                                    </span>
                                </div>

                                <h2 className="text-xl font-black uppercase tracking-tight mb-8">Community Validation</h2>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10 mb-8">
                                    {[
                                        { label: 'Witnesses', value: incident.witnesses, color: 'text-blue-500' },
                                        { label: 'Validations', value: incident.validations, color: 'text-emerald-500' },
                                        { label: 'Disputes', value: incident.disputes, color: 'text-slate-500' }
                                    ].map((stat, i) => (
                                        <div key={i} className="bg-white/[0.03] border border-white/5 rounded-3xl p-8 text-center group-hover:bg-white/[0.05] transition-all">
                                            <div className="text-4xl font-black mb-2">{stat.value}</div>
                                            <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 group-hover:text-slate-400 transition-colors uppercase">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-4 relative z-10">
                                    <button
                                        onClick={() => id && dispatch(voteIncident({ id_signalement: parseInt(id), type_vote: 'positif' }))}
                                        disabled={communityLoading}
                                        className="flex-1 h-14 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center gap-3 text-emerald-500 font-black uppercase tracking-widest text-[10px] hover:bg-emerald-500 hover:text-white transition-all disabled:opacity-50"
                                    >
                                        <ThumbsUp size={18} /> Valider le signalement
                                    </button>
                                    <button
                                        onClick={() => id && dispatch(voteIncident({ id_signalement: parseInt(id), type_vote: 'negatif' }))}
                                        disabled={communityLoading}
                                        className="flex-1 h-14 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center justify-center gap-3 text-red-500 font-black uppercase tracking-widest text-[10px] hover:bg-red-500 hover:text-white transition-all disabled:opacity-50"
                                    >
                                        <ThumbsDown size={18} /> Contester
                                    </button>
                                </div>
                            </div>

                            {/* Comments Section */}
                            <div className="glass-dark border border-white/10 rounded-[3rem] p-8 sm:p-10 space-y-8">
                                <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                                    <MessageSquare size={24} className="text-blue-500" /> Discussion Communautaire
                                </h2>

                                <div className="space-y-6">
                                    {/* Post Comment */}
                                    <div className="flex gap-4">
                                        <div className="size-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                                            <UserCircle2 size={24} className="text-slate-500" />
                                        </div>
                                        <div className="flex-1 relative">
                                            <textarea
                                                value={commentText}
                                                onChange={(e) => setCommentText(e.target.value)}
                                                placeholder="Ajouter un commentaire..."
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-medium focus:ring-1 focus:ring-blue-500 focus:border-transparent outline-none min-h-[80px] no-scrollbar"
                                            />
                                            <button
                                                onClick={handlePostComment}
                                                disabled={!commentText.trim() || communityLoading}
                                                className="absolute bottom-4 right-4 size-10 bg-blue-600 hover:bg-blue-500 rounded-xl flex items-center justify-center text-white transition-all disabled:opacity-50"
                                            >
                                                <Send size={18} />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Comments List */}
                                    <div className="space-y-6 max-h-[400px] overflow-y-auto pr-4 no-scrollbar">
                                        {comments.length > 0 ? comments.map((c, i) => (
                                            <div key={i} className="flex gap-4 group">
                                                <div className="size-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                                                    <UserCircle2 size={24} className="text-slate-500" />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-1">
                                                        <span className="text-[10px] font-black uppercase text-white">{c.citoyen?.nom || 'Citoyen Anonyme'}</span>
                                                        <span className="text-[9px] font-bold text-slate-600">{new Date(c.date_vote).toLocaleDateString()}</span>
                                                    </div>
                                                    <p className="text-xs text-slate-400 font-medium leading-relaxed bg-white/[0.02] border border-white/5 p-4 rounded-2xl group-hover:bg-white/[0.04] transition-all">
                                                        {c.commentaire}
                                                    </p>
                                                </div>
                                            </div>
                                        )) : (
                                            <div className="text-center py-10 opacity-30">
                                                <MessageSquare size={48} className="mx-auto mb-4" />
                                                <p className="text-[10px] font-black uppercase tracking-widest">Aucun commentaire pour le moment</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column (4 cols) */}
                        <div className="xl:col-span-4 space-y-8">
                            {/* Responding Agency */}
                            <div className="glass-dark border border-white/10 rounded-[3.5rem] p-8 sm:p-10 bg-accent-orange/5 border-accent-orange/10 relative overflow-hidden">
                                <div className="flex items-start gap-6 relative z-10">
                                    <div className="size-16 rounded-2xl bg-accent-orange flex items-center justify-center text-white shadow-glow-orange shrink-0">
                                        <HardHat size={32} />
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-accent-orange mb-1">Responding Agency</p>
                                            <h3 className="text-2xl font-black uppercase tracking-tight leading-tight">{incident.agency.name}</h3>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[8px] font-black uppercase tracking-widest">{incident.agency.units} Units Dispatched</span>
                                            <span className="px-3 py-1 bg-accent-orange/20 border border-accent-orange/30 text-accent-orange text-[8px] font-black uppercase tracking-widest leading-none">{incident.agency.priority} Priority</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Status Management */}
                            <div className="glass-dark border border-white/10 rounded-[3.5rem] p-8 sm:p-10 space-y-4">
                                <h4 className="text-base font-black uppercase tracking-tight flex items-center gap-3">
                                    <CheckCircle2 size={18} className="text-accent-orange" /> Mise à Jour Statut
                                </h4>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                                    Statut actuel : <span className={`${realIncident.statut === 'resolu' ? 'text-emerald-400' : realIncident.statut === 'en_cours' ? 'text-blue-400' : 'text-accent-orange'}`}>{realIncident.statut}</span>
                                </p>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { label: 'En Cours', value: 'en_cours', color: 'border-blue-500/30 text-blue-400 hover:bg-blue-500' },
                                        { label: 'Résolu', value: 'resolu', color: 'border-emerald-500/30 text-emerald-400 hover:bg-emerald-500' },
                                        { label: 'Rejeté', value: 'rejete', color: 'border-red-500/30 text-red-400 hover:bg-red-500' },
                                        { label: 'Nouveau', value: 'nouveau', color: 'border-white/10 text-slate-300 hover:bg-white/10' },
                                    ].map(s => (
                                        <button
                                            key={s.value}
                                            disabled={realIncident.statut === s.value}
                                            onClick={() => id && dispatch(updateIncidentStatus({ id: parseInt(id), statut: s.value }))}
                                            className={`h-10 rounded-xl text-[9px] font-black uppercase tracking-wider border bg-white/5 ${s.color} hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed`}
                                        >
                                            {s.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Transparency Timeline */}
                            <div className="glass-dark border border-white/10 rounded-[3.5rem] p-8 sm:p-10 space-y-10">
                                <h4 className="text-lg font-black uppercase tracking-[0.2em] flex items-center gap-3">
                                    <Clock size={20} className="text-accent-orange" /> Transparency Timeline
                                </h4>

                                <div className="relative space-y-16 py-10">
                                    {/* Vertical Line - Centered */}
                                    <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-blue-500 via-accent-orange to-slate-800"></div>

                                    {incident.timeline.map((item, i) => (
                                        <div key={i} className={`relative flex items-center justify-center w-full ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                                            {/* Content Card */}
                                            <div className={`w-1/2 px-8 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                                                <div className={`glass-dark border border-white/5 p-4 rounded-2xl inline-block max-w-xs transition-all hover:border-white/20 ${i % 2 === 0 ? 'mr-auto' : 'ml-auto'}`}>
                                                    <div className="flex flex-col gap-1">
                                                        <h5 className={`text-xs font-black uppercase tracking-tight ${item.active ? 'text-white' : 'text-slate-400'}`}>
                                                            {item.status}
                                                        </h5>
                                                        <span className="text-[9px] font-bold text-slate-600 font-mono">{item.time}</span>
                                                        <p className="text-[10px] text-slate-500 font-medium leading-relaxed mt-2">{item.desc}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Center Icon */}
                                            <div className="relative z-10 shrink-0">
                                                <div className={`size-10 rounded-full flex items-center justify-center border-4 border-[#071526] shadow-2xl transition-all ${item.active ? 'bg-[#3b82f6] text-white shadow-blue-500/20' : 'bg-[#0B1F3A] text-slate-500'}`}>
                                                    <item.icon size={16} />
                                                </div>
                                            </div>

                                            {/* Spacer for the other side */}
                                            <div className="w-1/2"></div>
                                        </div>
                                    ))}
                                </div>

                            </div>

                            {/* Map Snippet */}
                            <div className="relative h-48 rounded-[3.5rem] overflow-hidden border border-white/10 shadow-2xl group cursor-pointer">
                                <img
                                    className="w-full h-full object-cover grayscale opacity-40 group-hover:scale-110 transition-transform duration-700"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDONSrsOf6aicOAgRD-E9YGWwBu4rbfE9VOZeBcbN_JRN0cBA-JhIP1gLkN59WXj4CjxJuDxKE0sg8ES9FGKmeobNpqwbfqqDkHAV__UbrR6msBKqZtoHrzdNoFoXE00swpAH1iG1lTxEdjjROEKjbBaVmRkGvmaH_c5rf5wFi9RRYJ0nGeE_zKDnykxWMbzZ2mZ_e0Zi3DlONQhvxb0RQQS1xhOpFtp0EcrMn1wPO0i5slqj1Aih6cJaVDfk4EXKjLgA79RE9Y5Ks"
                                    alt="Tactical Map"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#071526] to-transparent opacity-60"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="size-10 bg-accent-orange rounded-full shadow-glow-orange flex items-center justify-center">
                                        <MapPin size={24} className="text-white" />
                                    </div>
                                </div>
                                <div className="absolute bottom-6 inset-x-0 text-center">
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50">View Live Map</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer Disclaimer */}
                    <footer className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 pb-4">
                        <div className="flex items-center gap-3 text-slate-600">
                            <ShieldCheck size={16} />
                            <p className="text-[9px] font-medium max-w-md leading-relaxed">
                                Privacy Filter Active: Sensitive information has been automatically blurred to protect citizen privacy in accordance with Municipal Digital Privacy Act. <span className="text-slate-400 underline cursor-pointer">Learn more</span>
                            </p>
                        </div>
                        <div className="flex gap-8">
                            <button className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Report Similar Issue</button>
                            <button className="text-[10px] font-black uppercase tracking-widest text-[#3b82f6] hover:text-[#3b82f6]/80 transition-colors">View Local Map</button>
                        </div>
                    </footer>
                </div>
            </main>

        </div>
    );
};

export default IncidentDetail;
