import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Trash2, ArrowLeft, ArrowRight, RefreshCw } from 'lucide-react';

import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../app/store';
import { addImage, removeImage } from '../reportSlice';
import { supabase } from '../../../lib/supabase';

const ReportStep2 = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { images } = useSelector((state: RootState) => state.report);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadError, setUploadError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = async (file: File) => {
        if (!file) return;
        if (images.length >= 5) {
            setUploadError("Limite de 5 médias atteinte.");
            return;
        }

        setIsUploading(true);
        setUploadError(null);

        try {
            // Diagnostic
            const { data: buckets, error: listError } = await supabase.storage.listBuckets();
            console.log("Buckets disponibles:", buckets);
            if (listError) console.error("Erreur listage:", listError);

            if (!buckets?.find(b => b.name === 'preuves')) {
                throw new Error("Bucket 'preuves' introuvable dans ce projet.");
            }

            const fileExt = file.name.split('.').pop();
            const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
            const filePath = `incidents/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('preuves')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data } = supabase.storage
                .from('preuves')
                .getPublicUrl(filePath);

            dispatch(addImage(data.publicUrl));
        } catch (error: any) {
            console.error('Erreur attrapée:', error);
            setUploadError(`Échec: ${error.message}`);
        } finally {
            setIsUploading(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileUpload(e.dataTransfer.files[0]);
        }
    };

    return (
        <div className="bg-[#071526] text-white min-h-screen p-8">
            <header className="mb-10">
                <h1 className="text-4xl font-black uppercase tracking-tighter">Preuves Visuelles</h1>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Étape 2 : Collecte de preuves</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8 space-y-8">
                    <motion.div
                        onDrop={handleDrop}
                        onDragOver={(e) => e.preventDefault()}
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-white/20 rounded-[2rem] p-16 text-center cursor-pointer hover:bg-white/5"
                    >
                        <input type="file" ref={fileInputRef} className="hidden" accept="image/*,video/*" onChange={(e) => e.target.files && handleFileUpload(e.target.files[0])} />
                        <Camera size={48} className="mx-auto mb-4 text-accent-orange" />
                        <h3 className="text-xl font-black uppercase">Glissez vos images ou vidéos ici</h3>
                        {uploadError && <p className="text-red-500 mt-2">{uploadError}</p>}
                    </motion.div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        <AnimatePresence>
                            {images.map((url, index) => (
                                <motion.div key={url} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative aspect-square rounded-xl overflow-hidden border border-white/10">
                                    {url.match(/\.(mp4|mov|webm)$/i) ? (
                                        <video src={url} className="w-full h-full object-cover" controls />
                                    ) : (
                                        <img src={url} className="w-full h-full object-cover" />
                                    )}
                                    <button onClick={() => dispatch(removeImage(index))} className="absolute top-2 right-2 p-2 bg-red-500/80 rounded-lg"><Trash2 size={16} /></button>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <div className="mt-12 flex justify-between">
                <button onClick={() => navigate(-1)} className="px-10 py-4 bg-white/5 rounded-2xl font-black uppercase">Retour</button>
                <button onClick={() => navigate('/report/step3')} className="px-10 py-4 bg-accent-orange rounded-2xl font-black uppercase">Continuer</button>
            </div>
        </div>
    );
};
export default ReportStep2;
