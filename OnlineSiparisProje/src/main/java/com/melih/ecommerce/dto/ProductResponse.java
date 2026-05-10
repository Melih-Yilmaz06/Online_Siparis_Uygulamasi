package com.melih.ecommerce.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Ürün bilgilerini dönen response DTO.
 * Entity doğrudan dışarıya dönülmez, bu DTO kullanılır.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductResponse {

    private Long id;
    private String name;
    private String description;
    private Double price;
    private Double stockQuantity;
    private String imageUrl;
    private String imageBase64;
    private Long categoryId;
    private String categoryName;
    private String unitType;
}
