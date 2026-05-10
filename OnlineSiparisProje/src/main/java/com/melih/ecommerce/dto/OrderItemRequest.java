package com.melih.ecommerce.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Sipariş içindeki tek bir ürün kalemini temsil eden istek DTO.
 * OrderCreateRequest içinde liste olarak kullanılır.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItemRequest {

    @NotNull(message = "Ürün ID boş olamaz")
    private Long productId;

    @NotNull(message = "Miktar boş olamaz")
    @jakarta.validation.constraints.DecimalMin(value = "0.1", message = "Miktar en az 0.1 olmalıdır")
    private Double quantity;
}
