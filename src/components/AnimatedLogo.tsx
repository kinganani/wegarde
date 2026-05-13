import React from 'react';
import { motion } from 'framer-motion';
import {
    Wrench,
    FileText,
    Flame,
    AlertTriangle,
    Lightbulb,
    Droplets,
    Car,
    Settings
} from 'lucide-react';

const icons = [
    { Icon: Wrench, label: 'Maintenance' },
    { Icon: FileText, label: 'Rapports' },
    { Icon: Flame, label: 'Incendies' },
    { Icon: AlertTriangle, label: 'Alertes' },
    { Icon: Lightbulb, label: 'Énergie' },
    { Icon: Droplets, label: 'Eau' },
    { Icon: Car, label: 'Transport' },
    { Icon: Settings, label: 'Infrastructure' }
];

const AnimatedLogo: React.FC = () => {
    const [isFalling, setIsFalling] = React.useState(false);

    // Radius of the orbit
    const radius = 130;

    const handleLogoClick = () => {
        if (isFalling) return;
        setIsFalling(true);
        // After some time, return to orbit
        setTimeout(() => setIsFalling(false), 3000);
    };

    return (
        <div className="relative size-[400px] flex items-center justify-center">
            {/* Central W Logo */}
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                onClick={handleLogoClick}
                className="relative z-20 size-48 bg-[#071526] rounded-[3rem] border border-white/5 flex items-center justify-center shadow-4xl group cursor-pointer active:scale-95 transition-transform"
            >
                {/* Animated Border Glow */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-[3rem] border-2 border-transparent border-t-accent-orange border-b-accent-orange h-full w-full opacity-40 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />

                <svg className="w-24 h-24 text-accent-orange drop-shadow-glow-orange group-hover:scale-110 transition-transform duration-500" fill="none" viewBox="0 0 48 48">
                    <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path>
                </svg>

                {/* Pulse ring */}
                <motion.div
                    animate={{ scale: [1, 1.4], opacity: [0.3, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                    className="absolute inset-0 rounded-[3rem] bg-accent-orange/20 -z-10"
                />
            </motion.div>

            {/* Orbiting Icons */}
            <div className="absolute inset-0 pointer-events-none">
                {icons.map((item, idx) => {
                    const baseDelay = idx * (20 / icons.length);

                    return (
                        <motion.div
                            key={idx}
                            className="absolute left-1/2 top-1/2 -ml-6 -mt-6 pointer-events-auto"
                            animate={isFalling ? {
                                rotate: [null, 0], // Stop rotation and face down
                                y: [0, 600], // Fall down (off screen)
                                opacity: [1, 1, 0],
                            } : {
                                rotate: [0, 360],
                                y: 0,
                                opacity: 1,
                            }}
                            transition={isFalling ? {
                                rotate: { duration: 0.5 },
                                y: { duration: 2, ease: [0.45, 0.05, 0.55, 0.95] },
                                opacity: { duration: 2, times: [0, 0.8, 1] }
                            } : {
                                rotate: {
                                    duration: 20,
                                    repeat: Infinity,
                                    ease: [0.45, 0.05, 0.55, 0.95],
                                    delay: -baseDelay
                                },
                                y: { duration: 1 },
                                opacity: { duration: 1 }
                            }}
                            style={{
                                width: '48px',
                                height: '48px',
                                transformOrigin: isFalling ? 'center center' : `50% ${radius + 24}px`,
                                top: isFalling ? '50%' : `calc(50% - ${radius + 24}px)`,
                            }}
                        >
                            {/* The Icon itself, rotating back to stay upright */}
                            <motion.div
                                animate={isFalling ? { rotate: [null, 0] } : { rotate: [0, -360] }}
                                transition={isFalling ? { duration: 0.5 } : {
                                    duration: 20,
                                    repeat: Infinity,
                                    ease: [0.45, 0.05, 0.55, 0.95],
                                    delay: -baseDelay
                                }}
                                whileHover={{ scale: 1.2, y: -5 }}
                                className="size-12 bg-[#0c213c] border border-white/10 rounded-xl flex items-center justify-center text-accent-orange shadow-lg relative group overflow-hidden"
                            >
                                <item.Icon size={20} className="group-hover:animate-bounce" />

                                {/* Inner glow */}
                                <div className="absolute inset-0 bg-accent-orange/0 group-hover:bg-accent-orange/5 transition-colors"></div>

                                {/* Vibration Lines Micro-animation */}
                                <div className="absolute -left-1 -top-1 flex flex-col gap-0.5 opacity-20 group-hover:opacity-60 transition-opacity">
                                    <div className="w-3 h-0.5 bg-accent-orange rounded-full"></div>
                                    <div className="w-2 h-0.5 bg-accent-orange rounded-full" style={{ opacity: 0.5 }}></div>
                                </div>
                                <div className="absolute -right-1 -bottom-1 flex flex-col gap-0.5 opacity-20 group-hover:opacity-60 transition-opacity items-end">
                                    <div className="w-2 h-0.5 bg-accent-orange rounded-full" style={{ opacity: 0.5 }}></div>
                                    <div className="w-3 h-0.5 bg-accent-orange rounded-full"></div>
                                </div>
                            </motion.div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Orbit Rings visual */}
            <div className="absolute inset-0 border border-white/5 rounded-full scale-[0.65] opacity-20 pointer-events-none"></div>
            <div className={`absolute inset-0 border border-white/5 rounded-full scale-[0.85] opacity-10 pointer-events-none border-dashed animate-spin-slow ${isFalling ? 'opacity-0' : ''} transition-opacity duration-500`}></div>
        </div>
    );
};

export default AnimatedLogo;
