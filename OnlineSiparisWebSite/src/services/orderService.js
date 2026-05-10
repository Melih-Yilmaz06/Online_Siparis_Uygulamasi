import api from './api';

/**
 * Sipariş API servisi.
 * Müşteri ve Admin endpointleri.
 */
const orderService = {
    // ── Müşteri (CUSTOMER) Endpointleri ──────────────────────────

    /** Yeni sipariş oluşturur. */
    createOrder: (data) => api.post('/user/orders', data),

    /** Giriş yapan müşterinin siparişlerini getirir. */
    getMyOrders: () => api.get('/user/orders/my-orders'),

    // ── Admin Endpointleri ───────────────────────────────────────

    /** Tüm siparişleri getirir. */
    getAllOrders: () => api.get('/admin/orders'),

    /** Duruma göre siparişleri filtreler. */
    getOrdersByStatus: (status) => api.get(`/admin/orders/status/${status}`),

    /** ID'ye göre sipariş detayı getirir. */
    getOrderById: (id) => api.get(`/admin/orders/${id}`),

    /** Sipariş durumunu günceller. */
    updateOrderStatus: (id, data) =>
        api.patch(`/admin/orders/${id}/status`, data),
};

export default orderService;
