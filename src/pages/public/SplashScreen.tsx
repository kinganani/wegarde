import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedLogo from '../../components/AnimatedLogo';

interface SplashScreenProps {
    onComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState('Initializing Node...');

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(onComplete, 800);
                    return 100;
                }
                return prev + 1.5;
            });
        }, 30);

        const statusInterval = setInterval(() => {
            const statuses = [
                'Establishing Secure Link...',
                'Calibrating Geo-Matrix...',
                'Fetching Node Records...',
                'Verifying Identity...',
                'Synchronizing Ledger...',
                'Protocol Ready.'
            ];
            setStatus(statuses[Math.floor((progress / 100) * statuses.length)] || 'Protocol Ready.');
        }, 800);

        return () => {
            clearInterval(interval);
            clearInterval(statusInterval);
        };
    }, [onComplete, progress]);

    return (
        <div className="fixed inset-0 bg-[#071526] flex flex-col items-center justify-center z-[9999] overflow-hidden">

            {/* High-Fi Background Mesh */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 45, 0],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-[20%] -left-[10%] w-full h-full bg-accent-orange/10 rounded-full blur-[180px]"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        rotate: [0, -45, 0],
                        opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="absolute -bottom-[20%] -right-[10%] w-full h-full bg-blue-500/10 rounded-full blur-[150px]"
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:40px_40px]"></div>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-16">

                {/* Logo Container */}
                <div className="relative">
                    <AnimatedLogo />
                </div>

                <div className="flex flex-col items-center gap-8 w-[400px]">
                    <div className="text-center space-y-2">
                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-5xl font-black tracking-tighter text-white uppercase"
                        >
                            WEGARD
                        </motion.h1>
                        <motion.p
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-[10px] font-black uppercase tracking-[0.6em] text-accent-orange opacity-60"
                        >
                            Civic Resilience Node
                        </motion.p>
                    </div>

                    {/* Progress System */}
                    <div className="w-full space-y-4">
                        <div className="flex justify-between items-end">
                            <AnimatePresence mode="wait">
                                <motion.p
                                    key={status}
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    className="text-[9px] font-black uppercase tracking-widest text-slate-500"
                                >
                                    {status}
                                </motion.p>
                            </AnimatePresence>
                            <span className="text-[10px] font-black text-white">{Math.round(progress)}%</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 shadow-inner">
                            <motion.div
                                className="h-full bg-accent-orange shadow-glow-orange"
                                style={{ width: `${progress}%` }}
                                transition={{ type: 'spring', damping: 15, stiffness: 100 }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.2 }}
                transition={{ delay: 1 }}
                className="absolute bottom-12 text-[9px] font-black uppercase tracking-[0.5em] text-white"
            >
                Protocol v4.2.0 | SECURE-LINK-ACTIVE
            </motion.p>
        </div>
    );
};

export default SplashScreen;
