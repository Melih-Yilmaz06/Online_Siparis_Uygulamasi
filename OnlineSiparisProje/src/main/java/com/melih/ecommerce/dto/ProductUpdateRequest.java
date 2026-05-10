package com.melih.ecommerce.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Ürün güncelleme isteği için DTO.
 * Admin tarafından stok, fiyat ve diğer bilgilerin güncellenmesinde kullanılır.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductUpdateRequest {

    @Size(max = 150, message = "Ürün adı en fazla 150 karakter olabilir")
    private String name;

    @Size(max = 1000, message = "Açıklama en fazla 1000 karakter olabilir")
    private String description;

    @DecimalMin(value = "0.01", message = "Fiyat en az 0.01 TL olmalıdır")
    private Double price;

    @jakarta.validation.constraints.DecimalMin(value = "0.0", message = "Stok miktarı negatif olamaz")
    private Double stockQuantity;

    @Size(max = 500, message = "Görsel URL'si en fazla 500 karakter olabilir")
    private String imageUrl;

    private String imageBase64;

    private Long categoryId;

    @Pattern(regexp = "^(ADET|KG)$", message = "Birim tipi sadece ADET veya KG olabilir")
    private String unitType;
}
