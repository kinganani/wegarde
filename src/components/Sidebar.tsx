import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    Map as MapIcon,
    BarChart3,
    Users,
    Settings,
    ShieldCheck,
    Menu,
    X,
    LogOut
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../app/store';
import { logout } from '../features/auth/authSlice';

interface SidebarProps {
    activeTab: string;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const { user, role } = useSelector((state: RootState) => state.auth);
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = async () => {
        await dispatch(logout());
        navigate('/login');
    };

    const menuItems = [
        { id: 'dashboard', label: 'Centre de Commande', icon: LayoutDashboard, path: '/pro/dashboard' },
        { id: 'incidents', label: 'Signaux d\'Incidents', icon: ShieldCheck, path: '/pro/incidents' },
        { id: 'map', label: 'Carte du Territoire', icon: MapIcon, path: '/map' },
        { id: 'analytics', label: "Matrice d'Analyse", icon: BarChart3, path: '/pro/analytics' },
        { id: 'community', label: 'Réseau Civique', icon: Users, path: '/pro/community' },
    ];


    const handleNav = (path: string) => {
        navigate(path);
        setMobileOpen(false);
    };

    const SidebarContent = () => (
        <>
            {/* Logo & Branding */}
            <div className="px-5 lg:px-8 mb-10 flex items-center gap-3 group cursor-pointer" onClick={() => handleNav('/')}>
                <div className="bg-accent-orange/20 p-2 rounded-xl border border-accent-orange/30 shadow-glow-orange group-hover:scale-110 transition-transform shrink-0">
                    <ShieldCheck className="text-accent-orange" size={22} />
                </div>
                <div className="block">
                    <h1 className="text-white text-lg font-black tracking-tighter uppercase leading-none">WEGARD</h1>
                    <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.15em] mt-1">Espace Pro</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 space-y-1.5">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => handleNav(item.path)}
                        className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all group relative overflow-hidden ${activeTab === item.id
                            ? 'bg-accent-orange text-white shadow-glow-orange'
                            : 'text-slate-500 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        <item.icon size={20} className={`shrink-0 ${activeTab === item.id ? '' : 'group-hover:scale-110 transition-transform'}`} />
                        <span className={`text-xs font-bold uppercase tracking-wider truncate ${activeTab === item.id ? 'opacity-100' : 'opacity-60'}`}>
                            {item.label}
                        </span>
                        {activeTab === item.id && (
                            <motion.div layoutId="activePill" className="absolute right-0 w-1 h-5 bg-white rounded-l-full" />
                        )}
                    </button>
                ))}
            </nav>

            {/* Footer */}
            <div className="mt-auto px-3 space-y-4 pb-2">
                <button onClick={() => handleNav('/pro/settings')} className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-slate-500 hover:text-white hover:bg-white/5 transition-all group">
                    <Settings size={20} className="group-hover:rotate-90 transition-transform shrink-0" />
                    <span className="text-xs font-bold uppercase tracking-wider opacity-60">Paramètres</span>
                </button>

                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-red-500 hover:text-white hover:bg-red-500/10 transition-all group">
                    <LogOut size={20} className="group-hover:translate-x-1 transition-transform shrink-0" />
                    <span className="text-xs font-bold uppercase tracking-wider opacity-60">Déconnexion</span>
                </button>

                <div className="bg-white/5 border border-white/5 rounded-2xl p-3 flex items-center gap-3 overflow-hidden">
                    <div className="size-10 rounded-xl bg-accent-orange/20 border border-accent-orange/30 flex items-center justify-center shrink-0 font-black text-accent-orange text-sm uppercase">
                        {user?.full_name?.[0] || user?.email?.[0] || 'A'}
                    </div>
                    <div className="overflow-hidden min-w-0">
                        <p className="text-white text-[11px] font-black truncate uppercase tracking-tight leading-none">
                            {user?.full_name || 'Utilisateur'}
                        </p>
                        <p className="text-slate-500 text-[9px] font-bold mt-1 uppercase tracking-wider truncate">
                            {role === 'admin' ? 'Administrateur' : role === 'agent' ? 'Agent' : role === 'operateur' ? 'Opérateur' : 'Citoyen'}
                        </p>
                    </div>
                </div>
            </div>
        </>
    );

    return (
        <>
            {/* Mobile Toggle Button */}
            <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden fixed top-4 left-4 z-[60] p-2.5 bg-[#0c213c] border border-white/10 rounded-xl text-white shadow-xl hover:bg-accent-orange transition-colors"
            >
                <Menu size={22} />
            </button>

            {/* Mobile Overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]"
                        onClick={() => setMobileOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.aside
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 250 }}
                        className="lg:hidden fixed left-0 top-0 bottom-0 w-64 bg-[#071526] border-r border-white/5 flex flex-col py-6 z-[80] overflow-y-auto no-scrollbar"
                    >
                        <button
                            onClick={() => setMobileOpen(false)}
                            className="absolute top-4 right-4 p-2 text-slate-500 hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>
                        <SidebarContent />
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex w-64 xl:w-72 bg-[#071526] border-r border-white/5 flex-col py-6 fixed left-0 top-0 bottom-0 overflow-y-auto no-scrollbar z-50">
                <SidebarContent />
            </aside>
        </>
    );
};

export default Sidebar;
