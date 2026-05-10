import api from './api';

/**
 * Ürün ve Kategori API servisi.
 * Public endpointler (herkese açık) ve Admin endpointleri.
 */
const productService = {
    // ── Public Endpointler ───────────────────────────────────────

    /** Tüm kategorileri getirir. */
    getCategories: () => api.get('/public/categories'),

    /** Stokta olan tüm ürünleri getirir. */
    getAvailableProducts: () => api.get('/public/products'),

    /** ID'ye göre ürün detayı getirir. */
    getProductById: (id) => api.get(`/public/products/${id}`),

    /** Kategoriye göre stokta olan ürünleri getirir. */
    getProductsByCategory: (categoryId) =>
        api.get(`/public/products/category/${categoryId}`),

    // ── Admin Endpointler ────────────────────────────────────────

    /** Tüm ürünleri getirir (stoksuz dahil). */
    getAllProducts: () => api.get('/admin/products'),

    /** Yeni ürün ekler. */
    createProduct: (data) => api.post('/admin/products', data),

    /** Ürün bilgilerini günceller. */
    updateProduct: (id, data) => api.put(`/admin/products/${id}`, data),

    /** Stok ve fiyat hızlı günceller. */
    updateStockPrice: (id, data) =>
        api.patch(`/admin/products/${id}/stock-price`, data),

    /** Ürün siler. */
    deleteProduct: (id) => api.delete(`/admin/products/${id}`),

    // ── Admin Kategori Endpointleri ──────────────────────────────

    /** Yeni kategori ekler. */
    createCategory: (data) => api.post('/admin/categories', data),

    /** Kategori günceller. */
    updateCategory: (id, data) => api.put(`/admin/categories/${id}`, data),

    /** Kategori siler. */
    deleteCategory: (id) => api.delete(`/admin/categories/${id}`),
};

export default productService;
