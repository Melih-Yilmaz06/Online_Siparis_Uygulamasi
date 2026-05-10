package com.melih.ecommerce.dto;

import jakarta.validation.constraints.DecimalMin;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Admin tarafından stok miktarı ve fiyat hızlı güncelleme isteği için DTO.
 * PATCH /api/v1/admin/products/{id}/stock-price
 *
 * En az bir alan dolu olmalıdır. Null olan alanlar güncellenmez.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StockPriceUpdateRequest {

    @jakarta.validation.constraints.DecimalMin(value = "0.0", message = "Stok miktarı negatif olamaz")
    private Double stockQuantity;

    @DecimalMin(value = "0.01", message = "Fiyat en az 0.01 TL olmalıdır")
    private Double price;
}
