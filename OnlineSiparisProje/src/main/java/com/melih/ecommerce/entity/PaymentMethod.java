package com.melih.ecommerce.entity;

/**
 * Ödeme yöntemleri.
 * KAPIDA_NAKIT: Kapıda nakit ödeme
 * KAPIDA_POS: Kapıda POS ile ödeme
 *
 * Not: Online/kredi kartı ödeme entegrasyonu bu projede bulunmamaktadır.
 */
public enum PaymentMethod {
    KAPIDA_NAKIT,
    KAPIDA_POS
}
