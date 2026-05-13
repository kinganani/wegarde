import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
    MapPin,
    Navigation,
    Plus,
    Minus,
    Info,
    ArrowRight,
    Shield,
    Hammer,
    Leaf,
    Droplets,
    X,
    CheckCircle2,
    RefreshCw,
    Search
} from 'lucide-react';

import { useDispatch, useSelector } from 'react-redux';
import { setCategory, setLocation } from '../reportSlice';
import { RootState } from '../../../app/store';

// Custom marker icon for Leaflet
const customIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
});

// Component to handle map center changes
const MapUpdater = ({ center }: { center: [number, number] }) => {
    const map = useMapEvents({});
    useEffect(() => {
        map.setView(center, map.getZoom());
    }, [center, map]);
    return null;
};

// Component to handle map interactions
const MapHandler = ({ onLocationChange }: { onLocationChange: (lat: number, lng: number) => void }) => {
    useMapEvents({
        click(e) {
            onLocationChange(e.latlng.lat, e.latlng.lng);
        },
    });
    return null;
};

const ReportStep1 = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { id_type, adresse, latitude, longitude } = useSelector((state: RootState) => state.report);
    const [isDetecting, setIsDetecting] = useState(false);
    const [geoError, setGeoError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState<any[]>([]);
    const [isSearching, setIsSearching] = useState(false);

    const updateLocationData = async (lat: number, lng: number) => {
        setIsDetecting(true);
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
            );
            const data = await response.json();
            const displayAddress = data.display_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`;

            dispatch(setLocation({
                latitude: lat,
                longitude: lng,
                adresse: displayAddress
            }));
            setSearchQuery(displayAddress);
        } catch (error) {
            console.error("Reverse geocoding error:", error);
            dispatch(setLocation({
                latitude: lat,
                longitude: lng,
                adresse: `${lat.toFixed(4)}, ${lng.toFixed(4)}`
            }));
        } finally {
            setIsDetecting(false);
        }
    };

    const handleSearch = async (query: string) => {
        setSearchQuery(query);
        if (query.length < 3) {
            setSuggestions([]);
            return;
        }

        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`
            );
            const data = await response.json();
            setSuggestions(data);
        } catch (error) {
            console.error("Search error:", error);
        }
    };

    const selectSuggestion = (suggestion: any) => {
        const lat = parseFloat(suggestion.lat);
        const lon = parseFloat(suggestion.lon);
        dispatch(setLocation({
            latitude: lat,
            longitude: lon,
            adresse: suggestion.display_name
        }));
        setSearchQuery(suggestion.display_name);
        setSuggestions([]);
    };

    useEffect(() => {
        if (!latitude || !longitude) {
            if (navigator.geolocation) {
                setIsDetecting(true);
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        updateLocationData(position.coords.latitude, position.coords.longitude);
                    },
                    () => {
                        setGeoError("Accès localisation refusé. Utilisez la carte.");
                        setIsDetecting(false);
                    }
                );
            }
        }
    }, []);

    const categories = [
        { id: 1, label: 'Infrastructure', icon: Hammer, desc: 'Nids-de-poule, éclairage défectueux...', color: 'text-blue-500', accent: 'bg-blue-500/10' },
        { id: 2, label: 'Sécurité Publique', icon: Shield, desc: 'Conditions dangereuses, activité suspecte...', color: 'text-red-500', accent: 'bg-red-500/10' },
        { id: 3, label: 'Environnement', icon: Leaf, desc: 'Dépôts sauvages, parcs mal entretenus...', color: 'text-emerald-500', accent: 'bg-emerald-500/10' },
        { id: 4, label: 'Services Publics', icon: Droplets, desc: 'Fuites d’eau, risques électriques...', color: 'text-amber-500', accent: 'bg-amber-500/10' },
    ];

    return (
        <div className="bg-[#071526] text-white min-h-screen flex flex-col font-sans transition-all overflow-x-hidden">
            <header className="flex items-center justify-between px-6 h-20 border-b border-white/5 bg-[#071526]/80 backdrop-blur-xl sticky top-0 z-[1000]">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/pro/dashboard')}>
                        <div className="size-8 bg-accent-orange p-1.5 rounded-xl text-white shadow-glow-orange">
                            <svg fill="none" viewBox="0 0 48 48"><path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path></svg>
                        </div>
                        <h2 className="text-xl font-black uppercase tracking-tighter">WEGARD</h2>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/pro/dashboard')} className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-red-500 transition-colors">ANNULER</button>
                    <button onClick={() => navigate('/pro/dashboard')} className="size-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 text-slate-400"><X size={18} /></button>
                </div>
            </header>

            <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8 flex flex-col gap-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-2">
                        <h1 className="text-4xl font-black uppercase tracking-tightest mb-1">Signalement d'Incident</h1>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Étape 1 : Localisation Précise</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        <div className="flex justify-between w-64">
                            <span className="text-[10px] font-black text-accent-orange tracking-widest">PHASE 1 : GÉOLOCALISATION</span>
                            <span className="text-[10px] font-black text-slate-500">33%</span>
                        </div>
                        <div className="h-1.5 w-64 bg-white/5 rounded-full overflow-hidden border border-white/5">
                            <motion.div initial={{ width: 0 }} animate={{ width: '33%' }} className="h-full bg-accent-orange shadow-glow-orange" />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-7 flex flex-col gap-6">
                        <div className="relative h-[500px] rounded-[3rem] overflow-hidden border border-white/10 shadow-4xl bg-[#0c213c] z-10">
                            <MapContainer 
                                center={[latitude || 6.1319, longitude || 1.2227]} 
                                zoom={15} 
                                style={{ height: '100%', width: '100%' }}
                                zoomControl={false}
                            >
                                <TileLayer
                                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                                />
                                <MapHandler onLocationChange={updateLocationData} />
                                <MapUpdater center={[latitude || 6.1319, longitude || 1.2227]} />
                                {latitude && longitude && (
                                    <Marker 
                                        position={[latitude, longitude]} 
                                        icon={customIcon}
                                        draggable={true}
                                        eventHandlers={{
                                            dragend: (e) => {
                                                const marker = e.target;
                                                const position = marker.getLatLng();
                                                updateLocationData(position.lat, position.lng);
                                            },
                                        }}
                                    />
                                )}
                            </MapContainer>

                            {/* Search Bar Overlay */}
                            <div className="absolute top-24 left-6 right-6 z-[1001]">
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-accent-orange transition-colors">
                                        <Search size={18} />
                                    </div>
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => handleSearch(e.target.value)}
                                        placeholder="Rechercher une adresse ou un lieu..."
                                        className="w-full h-14 pl-12 pr-4 bg-[#071526]/80 backdrop-blur-xl border border-white/10 rounded-2xl text-sm font-bold focus:border-accent-orange outline-none transition-all placeholder:text-slate-600"
                                    />
                                    
                                    {/* Search Suggestions */}
                                    <AnimatePresence>
                                        {suggestions.length > 0 && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="absolute top-16 left-0 right-0 bg-[#071526]/95 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-3xl"
                                            >
                                                {suggestions.map((s, i) => (
                                                    <button
                                                        key={i}
                                                        onClick={() => selectSuggestion(s)}
                                                        className="w-full px-5 py-4 text-left text-[11px] font-bold border-b border-white/5 hover:bg-accent-orange/10 hover:text-accent-orange transition-all flex items-center gap-3"
                                                    >
                                                        <MapPin size={14} className="shrink-0 opacity-50" />
                                                        <span className="truncate">{s.display_name}</span>
                                                    </button>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>

                            <div className="absolute top-6 left-6 right-6 z-[1000]">
                                <div className="glass-dark border border-white/15 p-4 rounded-2xl flex items-center gap-4 shadow-2xl">
                                    <div className="size-10 rounded-xl bg-accent-orange flex items-center justify-center text-white shadow-glow-orange shrink-0">
                                        {isDetecting ? <RefreshCw className="animate-spin" size={18} /> : <Navigation size={18} />}
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className="text-[8px] font-black uppercase text-accent-orange tracking-widest mb-1">Position Active</p>
                                        <p className="text-xs font-bold truncate">{adresse || "Sélectionnez un point sur la carte"}</p>
                                    </div>
                                </div>
                            </div>

                            {geoError && (
                                <div className="absolute bottom-6 left-6 right-6 z-[1000]">
                                    <div className="bg-red-500/20 border border-red-500/30 p-3 rounded-xl text-red-500 text-[10px] font-bold flex items-center gap-2">
                                        <AlertCircle size={14} /> {geoError}
                                    </div>
                                </div>
                            )}
                        </div>
                        <p className="text-center text-[10px] font-black text-slate-500 uppercase tracking-widest italic">
                            Astuce : Cliquez ou faites glisser le marqueur pour ajuster la position exacte.
                        </p>
                    </div>

                    <div className="lg:col-span-5 flex flex-col gap-8">
                        <div>
                            <h2 className="text-2xl font-black uppercase tracking-tight mb-2">Choisir une Catégorie</h2>
                            <p className="text-sm text-slate-500 font-medium leading-relaxed">Le type d'incident permet d'alerter les bons services d'urgence.</p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 flex-1">
                            {categories.map((cat) => (
                                <motion.button
                                    key={cat.id}
                                    whileHover={{ x: 8 }}
                                    onClick={() => dispatch(setCategory(cat.id))}
                                    className={`relative p-6 rounded-[2rem] border text-left transition-all flex items-center gap-6 ${id_type === cat.id ? 'bg-[#0c213c] border-accent-orange shadow-2xl' : 'bg-white/5 border-white/5 hover:border-white/10'}`}
                                >
                                    <div className={`size-14 rounded-2xl flex items-center justify-center transition-all ${id_type === cat.id ? 'bg-accent-orange text-white' : `${cat.accent} ${cat.color}`}`}>
                                        <cat.icon size={28} />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className={`text-lg font-black uppercase tracking-tight ${id_type === cat.id ? 'text-white' : 'text-slate-200'}`}>{cat.label}</h3>
                                        <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">{cat.desc}</p>
                                    </div>
                                    {id_type === cat.id && <CheckCircle2 size={24} className="text-accent-orange" />}
                                </motion.button>
                            ))}
                        </div>

                        <button
                            onClick={() => navigate('/report/step2')}
                            disabled={!id_type || !latitude}
                            className={`h-16 w-full rounded-2xl font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${id_type && latitude ? 'bg-accent-orange text-white shadow-glow-orange hover:translate-y-[-4px]' : 'bg-white/5 text-white/10 cursor-not-allowed'}`}
                        >
                            VALIDER LA ZONE <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </main>
            <style>{`.shadow-glow-orange { box-shadow: 0 0 25px rgba(255,100,50,0.4); } .leaflet-container { background: #0c213c !important; }`}</style>
        </div>
    );
};

const AlertCircle = ({ size, className }: { size?: number, className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
);

export default ReportStep1;
