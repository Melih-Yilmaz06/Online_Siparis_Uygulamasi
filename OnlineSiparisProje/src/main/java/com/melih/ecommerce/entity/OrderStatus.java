package com.melih.ecommerce.entity;

/**
 * Sipariş durumları.
 * ALINDI: Sipariş alındı
 * HAZIRLANIYOR: Sipariş hazırlanıyor
 * YOLDA: Sipariş yolda
 * TESLIM_EDILDI: Sipariş teslim edildi
 * IPTAL: Sipariş iptal edildi
 */
public enum OrderStatus {
    ALINDI,
    HAZIRLANIYOR,
    YOLDA,
    TESLIM_EDILDI,
    IPTAL
}
