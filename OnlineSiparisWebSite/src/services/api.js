import axios from 'axios';
import { getToken, isTokenExpired, clearAuthData } from '../utils/tokenHelper';

/**
 * Axios instance — Tüm API istekleri için merkezi yapılandırma.
 *
 * Özellikler:
 * - Base URL: Backend'e yönlendirme (localhost:8080)
 * - Request Interceptor: Her isteğe JWT token otomatik eklenir
 * - Response Interceptor: 401 hatalarında otomatik logout
 */
const api = axios.create({
    baseURL: 'http://localhost:8080/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
});

/**
 * Request Interceptor
 * Her API isteğinden önce çalışır.
 * localStorage'daki JWT token'ı Authorization header'ına ekler.
 * Token süresi dolmuşsa temizler ve login'e yönlendirir.
 */
api.interceptors.request.use(
    (config) => {
        const token = getToken();

        if (token) {
            if (isTokenExpired(token)) {
                clearAuthData();
                window.location.href = '/login';
                return Promise.reject(new Error('Token süresi dolmuş'));
            }
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * Response Interceptor
 * Her API yanıtından sonra çalışır.
 * 401 (Unauthorized) hatalarında token'ı temizleyip login'e yönlendirir.
 */
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            clearAuthData();
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;
