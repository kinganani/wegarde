import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../app/store';
import { verifySession } from '../features/auth/authSlice';

interface ProtectedRouteProps {
    children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    const { user, loading, role } = useSelector((state: RootState) => state.auth);
    const location = useLocation();
    const dispatch = useDispatch<AppDispatch>();

    React.useEffect(() => {
        if (user && !loading) {
            dispatch(verifySession());
        }
    }, [dispatch, location.pathname]); // will trigger on path change

    if (loading) {
        return (
            <div className="min-h-screen bg-[#071526] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent-orange"></div>
            </div>
        );
    }

    if (!user) {
        // Rediriger vers la page de connexion, mais enregistrer l'emplacement actuel
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Redirections dynamiques basées sur le rôle vérifié en temps réel
    if (location.pathname.startsWith('/pro') && role === 'citoyen') {
        return <Navigate to="/citoyen/dashboard" replace />;
    }

    if (location.pathname.startsWith('/citoyen') && (role === 'agent' || role === 'admin' || role === 'super_admin')) {
        return <Navigate to="/pro/dashboard" replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;
