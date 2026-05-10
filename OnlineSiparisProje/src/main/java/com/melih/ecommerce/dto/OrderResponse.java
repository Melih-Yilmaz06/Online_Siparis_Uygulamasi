package com.melih.ecommerce.dto;

import com.melih.ecommerce.entity.OrderStatus;
import com.melih.ecommerce.entity.PaymentMethod;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Sipariş bilgilerini dönen response DTO.
 * Sipariş kalemleri, durum, ödeme yöntemi ve kullanıcı bilgileri içerir.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderResponse {

    private Long id;
    private LocalDateTime orderDate;
    private Double totalAmount;
    private OrderStatus status;
    private PaymentMethod paymentMethod;

    // Siparişi veren kullanıcı bilgileri
    private Long userId;
    private String userFullName;

    // Teslimat Adresi
    private String shippingAddress;

    // Sipariş kalemleri
    private List<OrderItemResponse> items;
}
