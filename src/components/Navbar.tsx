import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    Home,
    Shield,
    Map,
    AlertTriangle,
    FileText,
    Mail,
    LayoutDashboard,
    Menu,
    X,
    LogIn
} from 'lucide-react';

const Navbar: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);

    const navItems = [
        { label: 'Accueil', icon: Home, path: '/' },
        { label: 'Mission', icon: Shield, path: '/mission' },
        { label: 'Carte', icon: Map, path: '/map' },
        { label: 'Signaux', icon: FileText, path: '/pro/incident/WGD-84291' },
        { label: 'Signaler', icon: AlertTriangle, path: '/report/step1' },
        { label: 'Livre Blanc', icon: FileText, path: '/whitepaper' },
        { label: 'Dashboard', icon: LayoutDashboard, path: '/pro/dashboard' },
        { label: 'Contact', icon: Mail, path: '/contact' },
    ];

    const isActive = (path: string) => location.pathname === path;

    return (
        <>
            {/* Desktop & Mobile Navbar */}
            <header className="sticky top-0 z-50 w-full flex justify-center px-4 py-3 sm:py-5">
                <nav className="flex items-center justify-between sm:justify-start gap-1 bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-full shadow-lg shadow-slate-900/5 border border-slate-200/80 px-2 py-2 w-full sm:max-w-fit transition-all duration-300">
                    {/* Logo + Brand */}
                    <div
                        className="flex items-center gap-2.5 pl-3 pr-5 cursor-pointer group"
                        onClick={() => navigate('/')}
                    >
                        <div className="size-9 bg-[#FF6B00] rounded-full flex items-center justify-center text-white shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 48 48">
                                <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path>
                            </svg>
                        </div>
                        <span className="text-[#0B1F3A] text-lg font-black tracking-tighter">WEGARD</span>
                    </div>

                    {/* Separator - Hidden on Mobile */}
                    <div className="w-px h-8 bg-slate-200 mx-1 hidden lg:block"></div>

                    {/* Nav Links - Desktop */}
                    <div className="hidden lg:flex items-center gap-0.5">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const active = isActive(item.path);
                            return (
                                <button
                                    key={item.label}
                                    onClick={() => navigate(item.path)}
                                    className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap ${active
                                        ? 'bg-[#0B1F3A]/8 text-[#0B1F3A]'
                                        : 'text-slate-500 hover:text-[#0B1F3A] hover:bg-slate-50'
                                        }`}
                                >
                                    <Icon size={16} strokeWidth={active ? 2.5 : 2} className={active ? 'text-[#FF6B00]' : ''} />
                                    <span>{item.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Separator - Hidden on Mobile */}
                    <div className="w-px h-8 bg-slate-200 mx-1 hidden lg:block"></div>

                    {/* Login Button - Hidden on Mobile */}
                    <div className="hidden lg:flex items-center gap-1 pr-1">
                        <button
                            onClick={() => navigate('/login')}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-[#FF6B00] hover:bg-[#E66000] transition-all shadow-md shadow-orange-500/20 active:scale-95"
                        >
                            <LogIn size={16} />
                            Connexion
                        </button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="lg:hidden size-10 rounded-xl flex items-center justify-center text-slate-600 bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-all mr-1"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </nav>
            </header>

            {/* Mobile Dropdown */}
            {mobileOpen && (
                <div className="fixed inset-x-0 top-20 z-40 px-4 lg:hidden">
                    <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-200 p-4 space-y-1">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const active = isActive(item.path);
                            return (
                                <button
                                    key={item.label}
                                    onClick={() => { navigate(item.path); setMobileOpen(false); }}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${active
                                        ? 'bg-[#0B1F3A]/5 text-[#0B1F3A]'
                                        : 'text-slate-500 hover:text-[#0B1F3A] hover:bg-slate-50'
                                        }`}
                                >
                                    <Icon size={18} className={active ? 'text-[#FF6B00]' : ''} />
                                    {item.label}
                                </button>
                            );
                        })}
                        <div className="pt-3 border-t border-slate-100 mt-2">
                            <button
                                onClick={() => { navigate('/login'); setMobileOpen(false); }}
                                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-sm font-bold text-white bg-[#FF6B00] hover:bg-[#E66000] transition-all"
                            >
                                <LogIn size={16} />
                                Connexion
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
