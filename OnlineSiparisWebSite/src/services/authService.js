import api from './api';

/**
 * Kimlik doğrulama (Auth) API servisi.
 */
const authService = {
    /**
     * Yeni kullanıcı kaydı.
     * POST /auth/register
     */
    register: (data) => api.post('/auth/register', data),

    /**
     * Kullanıcı girişi.
     * POST /auth/login
     */
    login: (data) => api.post('/auth/login', data),
};

export default authService;
