package com.melih.ecommerce.dto;

import com.melih.ecommerce.entity.PaymentMethod;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

/**
 * Sipariş oluşturma isteği için DTO.
 * Müşteri sepetindeki ürünlerle birlikte ödeme yöntemi seçerek sipariş verir.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderCreateRequest {

    @NotNull(message = "Ödeme yöntemi boş olamaz (KAPIDA_NAKIT veya KAPIDA_POS)")
    private PaymentMethod paymentMethod;

    @NotEmpty(message = "Sipariş en az bir ürün içermelidir")
    @Valid
    private List<OrderItemRequest> items;

    @NotNull(message = "Toplam tutar boş olamaz")
    private Double totalAmount;

    @NotEmpty(message = "Teslimat adresi boş olamaz")
    private String shippingAddress;
}
