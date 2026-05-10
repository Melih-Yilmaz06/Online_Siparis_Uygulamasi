import { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';
import {
    setToken,
    getToken,
    setUserInfo,
    getUserInfo,
    clearAuthData,
    isTokenExpired,
} from '../utils/tokenHelper';

/**
 * Auth Context — Kullanıcı kimlik doğrulama state yönetimi.
 *
 * Sağladığı değerler:
 * - user: Mevcut kullanıcı bilgileri (null = giriş yapılmamış)
 * - isAuthenticated: Kullanıcı giriş yapmış mı?
 * - isAdmin: Kullanıcı admin mi?
 * - loading: İlk yükleme durumu
 * - login(email, password): Giriş fonksiyonu
 * - register(data): Kayıt fonksiyonu
 * - logout(): Çıkış fonksiyonu
 */
const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Uygulama ilk açıldığında localStorage'dan kullanıcı bilgisini yükle
    useEffect(() => {
        const token = getToken();
        const savedUser = getUserInfo();

        if (token && savedUser && !isTokenExpired(token)) {
            setUser(savedUser);
        } else {
            clearAuthData();
        }

        setLoading(false);
    }, []);

    /**
     * Kullanıcı girişi.
     * Başarılıysa token ve kullanıcı bilgisi kaydedilir.
     */
    const login = async (email, password) => {
        const response = await authService.login({ email, password });
        const data = response.data;

        const userData = {
            userId: data.userId,
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            role: data.role,
        };

        setToken(data.token);
        setUserInfo(userData);
        setUser(userData);

        return userData;
    };

    /**
     * Yeni kullanıcı kaydı.
     * Başarılıysa otomatik giriş yapılır.
     */
    const register = async (registerData) => {
        const response = await authService.register(registerData);
        const data = response.data;

        const userData = {
            userId: data.userId,
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            role: data.role,
        };

        setToken(data.token);
        setUserInfo(userData);
        setUser(userData);

        return userData;
    };

    /**
     * Çıkış — Token ve kullanıcı bilgisi temizlenir.
     */
    const logout = () => {
        clearAuthData();
        setUser(null);
    };

    const isAuthenticated = !!user;
    const isAdmin = user?.role === 'ADMIN';

    const value = {
        user,
        isAuthenticated,
        isAdmin,
        loading,
        login,
        register,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
