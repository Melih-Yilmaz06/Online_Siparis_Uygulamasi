import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Route Koruma (Guard) Bileşeni.
 * 
 * 1. Kullanıcı giriş yapmamışsa -> /login (Giriş yaptıktan sonra kaldığı yere dönmesi için state tutar)
 * 2. Giriş yapmış ama requiredRole (örn: 'ADMIN') farklıysa -> / (Ana sayfa)
 * 3. Her şey uygunsa -> İstenen sayfayı (children) render et
 */
const ProtectedRoute = ({ children, requiredRole }) => {
    const { isAuthenticated, user, loading } = useAuth();
    const location = useLocation();

    // Auth durumu henüz yükleniyorsa beyaz ekran yerine yükleniyor göstergesi
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    // Giriş yapılmamış
    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Yetki (Rol) kontrolü
    if (requiredRole && user?.role !== requiredRole) {
        // İzinsiz erişim denemesi, ana sayfaya gönder
        return <Navigate to="/" replace />;
    }

    // İzin verildi
    return children;
};

export default ProtectedRoute;
