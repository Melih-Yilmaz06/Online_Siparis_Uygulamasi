/**
 * Token yönetimi yardımcı fonksiyonları.
 * JWT token'ı localStorage'da saklama, okuma ve silme.
 */

const TOKEN_KEY = 'jwt_token';
const USER_KEY = 'user_info';

/**
 * JWT token'ı localStorage'a kaydeder.
 */
export const setToken = (token) => {
    localStorage.setItem(TOKEN_KEY, token);
};

/**
 * JWT token'ı localStorage'dan okur.
 */
export const getToken = () => {
    return localStorage.getItem(TOKEN_KEY);
};

/**
 * JWT token'ı localStorage'dan siler.
 */
export const removeToken = () => {
    localStorage.removeItem(TOKEN_KEY);
};

/**
 * Kullanıcı bilgilerini localStorage'a kaydeder.
 */
export const setUserInfo = (user) => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
};

/**
 * Kullanıcı bilgilerini localStorage'dan okur.
 */
export const getUserInfo = () => {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
};

/**
 * Kullanıcı bilgilerini localStorage'dan siler.
 */
export const removeUserInfo = () => {
    localStorage.removeItem(USER_KEY);
};

/**
 * Tüm auth verilerini temizler (logout).
 */
export const clearAuthData = () => {
    removeToken();
    removeUserInfo();
};

/**
 * JWT token'ın payload kısmını decode eder.
 * Token'ın süresini ve role bilgisini kontrol etmek için kullanılır.
 */
export const decodeToken = (token) => {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );
        return JSON.parse(jsonPayload);
    } catch {
        return null;
    }
};

/**
 * Token'ın süresinin dolup dolmadığını kontrol eder.
 */
export const isTokenExpired = (token) => {
    const decoded = decodeToken(token);
    if (!decoded || !decoded.exp) return true;
    return decoded.exp * 1000 < Date.now();
};
