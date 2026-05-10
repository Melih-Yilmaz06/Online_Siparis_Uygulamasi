package com.melih.ecommerce.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

/**
 * Ürün entity sınıfı.
 *
 * Her ürün bir kategoriye aittir (ManyToOne → Category).
 * Fiyat ve stok miktarı tutulur. Görsel URL'si opsiyoneldir.
 */
@Entity
@Table(name = "products")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(length = 1000)
    private String description;

    @Column(nullable = false)
    private Double price;

    /**
     * Mevcut stok miktarı. Sipariş oluşturulurken kontrol edilir
     * ve başarılı siparişte düşürülür.
     */
    @Column(nullable = false)
    @Builder.Default
    private Double stockQuantity = 0.0;

    @Column(length = 500)
    private String imageUrl;

    @Column(columnDefinition = "TEXT")
    private String imageBase64;

    @Column(length = 20, nullable = false)
    @Builder.Default
    private String unitType = "ADET";

    @Column(nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    /**
     * Ürünün ait olduğu kategori.
     * FetchType.LAZY: Kategori bilgisi sadece erişildiğinde yüklenir.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;
}
