package com.melih.ecommerce.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Sipariş kalemi bilgilerini dönen response DTO.
 * Ürünün sipariş anındaki birim fiyatını korur.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItemResponse {

    private Long id;
    private Long productId;
    private String productName;
    private Double quantity;
    private Double unitPrice;
    private Double totalPrice; // quantity × unitPrice
}
