import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    Search,
    Bell,
    Plus,
    ShieldCheck,
    LayoutDashboard,
    Map as MapIcon,
    BarChart3,
    AlertTriangle,
    UserCircle2,
    LogOut
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../app/store';
import { logout } from '../features/auth/authSlice';

const ProNavbar = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const location = useLocation();
    const { activeAlerts } = useSelector((state: RootState) => state.alerts);

    const handleLogout = async () => {
        await dispatch(logout());
        navigate('/login');
    };

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', path: '/pro/dashboard' },
        { id: 'incidents', label: 'Incidents', path: '/pro/incidents' },
        { id: 'map', label: 'Map', path: '/map' },
        { id: 'analytics', label: 'City Analytics', path: '/pro/analytics' },
    ];

    const isActive = (path: string) => location.pathname === path;

    return (
        <nav className="h-20 w-full flex items-center justify-between px-8 bg-[#071526]/50 backdrop-blur-3xl border-b border-white/5 sticky top-0 z-[100]">
            {/* Left: Brand + Nav Items */}
            <div className="flex items-center gap-12">
                <div className="flex items-center gap-3 cursor-pointer group" onClick={() => navigate('/')}>
                    <div className="size-8 bg-accent-orange p-1.5 rounded-lg text-white shadow-glow-orange group-hover:rotate-12 transition-transform">
                        <svg fill="none" viewBox="0 0 48 48">
                            <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path>
                        </svg>
                    </div>
                    <span className="text-white text-lg font-black tracking-tightest uppercase">WEGARD</span>
                </div>

                <div className="hidden lg:flex items-center gap-2">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => navigate(item.path)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${isActive(item.path)
                                ? 'bg-white/10 text-white'
                                : 'text-slate-500 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Center: Search */}
            <div className="hidden xl:flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/5 rounded-xl w-96 group focus-within:border-accent-orange/50 transition-all">
                <Search size={18} className="text-slate-600 group-focus-within:text-accent-orange transition-colors" />
                <input
                    type="text"
                    placeholder="Search incidents..."
                    className="bg-transparent border-none focus:ring-0 text-xs font-bold w-full placeholder-slate-600"
                />
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/report/step1')}
                    className="px-6 h-10 bg-[#3b82f6] hover:bg-[#2563eb] transition-all text-white text-[10px] font-black uppercase tracking-widest rounded-xl flex items-center gap-2 shadow-lg shadow-blue-500/20"
                >
                    <Plus size={16} strokeWidth={3} /> Report Incident
                </button>

                <div className="h-6 w-px bg-white/10 mx-2"></div>

                <button className="relative size-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-all">
                    <Bell size={18} />
                    {activeAlerts.length > 0 && (
                        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center border-2 border-[#071526]">
                            {activeAlerts.length}
                        </span>
                    )}
                </button>

                <button
                    onClick={handleLogout}
                    className="size-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-red-500 hover:bg-red-500/10 hover:border-red-500/20 transition-all"
                    title="Déconnexion"
                >
                    <LogOut size={18} />
                </button>

                <button className="size-10 rounded-xl overflow-hidden border border-white/10 hover:border-accent-orange transition-all group">
                    <img
                        src="https://i.pravatar.cc/100?u=admin"
                        alt="Profile"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                    />
                </button>
            </div>
        </nav>
    );
};

export default ProNavbar;
