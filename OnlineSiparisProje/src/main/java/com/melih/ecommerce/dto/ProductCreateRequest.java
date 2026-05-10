package com.melih.ecommerce.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Yeni ürün oluşturma isteği için DTO.
 * Admin tarafından kullanılır.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductCreateRequest {

    @NotBlank(message = "Ürün adı boş olamaz")
    @Size(max = 150, message = "Ürün adı en fazla 150 karakter olabilir")
    private String name;

    @Size(max = 1000, message = "Açıklama en fazla 1000 karakter olabilir")
    private String description;

    @NotNull(message = "Fiyat boş olamaz")
    @DecimalMin(value = "0.01", message = "Fiyat en az 0.01 TL olmalıdır")
    private Double price;

    @NotNull(message = "Stok miktarı boş olamaz")
    @jakarta.validation.constraints.DecimalMin(value = "0.0", message = "Stok miktarı negatif olamaz")
    private Double stockQuantity;

    @Size(max = 500, message = "Görsel URL'si en fazla 500 karakter olabilir")
    private String imageUrl;

    private String imageBase64;

    @NotNull(message = "Kategori ID boş olamaz")
    private Long categoryId;

    @NotBlank(message = "Birim tipi boş olamaz")
    @Pattern(regexp = "^(ADET|KG)$", message = "Birim tipi sadece ADET veya KG olabilir")
    @Builder.Default
    private String unitType = "ADET";
}
