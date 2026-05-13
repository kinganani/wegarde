import React from 'react';
import { motion } from 'framer-motion';

interface MapMarkerProps {
    type: 'critical' | 'pending' | 'verified';
}

const MapMarker: React.FC<MapMarkerProps> = ({ type }) => {
    const colors = {
        critical: 'bg-accent-orange',
        pending: 'bg-blue-500',
        verified: 'bg-emerald-500'
    };

    const shadows = {
        critical: 'shadow-glow-orange',
        pending: 'shadow-[0_0_20px_rgba(59,130,246,0.5)]',
        verified: 'shadow-glow-emerald'
    };

    return (
        <div className="relative group cursor-pointer">
            <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`absolute -inset-4 rounded-full ${colors[type]} opacity-20`}
            />
            <div className={`size-4 rounded-full ${colors[type]} border-2 border-white ${shadows[type]} relative z-10 transition-transform group-hover:scale-125`}></div>
        </div>
    );
};

export default MapMarker;
