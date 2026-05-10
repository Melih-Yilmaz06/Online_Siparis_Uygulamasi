/**
 * Fiyat ve tarih formatlama yardımcı fonksiyonları.
 */

/**
 * Sayıyı Türk Lirası formatında döner.
 * Örn: 49.90 → "₺49,90"
 */
export const formatPrice = (price) => {
    if (price == null) return '₺0,00';
    return new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: 'TRY',
        minimumFractionDigits: 2,
    }).format(price);
};

/**
 * ISO tarih string'ini okunabilir formatta döner.
 * Örn: "2026-04-10T14:30:00" → "10 Nisan 2026, 14:30"
 */
export const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Intl.DateTimeFormat('tr-TR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(new Date(dateString));
};

/**
 * Sipariş durumu enum'ını Türkçe kullanıcı dostu metne çevirir.
 */
export const formatOrderStatus = (status) => {
    const statusMap = {
        ALINDI: 'Sipariş Alındı',
        HAZIRLANIYOR: 'Hazırlanıyor',
        YOLDA: 'Yolda',
        TESLIM_EDILDI: 'Teslim Edildi',
        IPTAL: 'İptal Edildi',
    };
    return statusMap[status] || status;
};

/**
 * Sipariş durumuna göre Tailwind renk sınıfı döner.
 */
export const getStatusColor = (status) => {
    const colorMap = {
        ALINDI: 'bg-blue-100 text-blue-800',
        HAZIRLANIYOR: 'bg-yellow-100 text-yellow-800',
        YOLDA: 'bg-purple-100 text-purple-800',
        TESLIM_EDILDI: 'bg-green-100 text-green-800',
        IPTAL: 'bg-black text-white',
    };
    return colorMap[status] || 'bg-gray-100 text-gray-800';
};

/**
 * Ödeme yöntemi enum'ını Türkçe metne çevirir.
 */
export const formatPaymentMethod = (method) => {
    const methodMap = {
        KAPIDA_NAKIT: 'Kapıda Nakit',
        KAPIDA_POS: 'Kapıda POS',
    };
    return methodMap[method] || method;
};
