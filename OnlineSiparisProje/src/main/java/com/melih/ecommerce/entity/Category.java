package com.melih.ecommerce.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

/**
 * Market kategorisi entity sınıfı.
 *
 * Örnekler: Meyve, Sebze, Atıştırmalık, İçecek vb.
 * Bir kategorinin altında birden fazla ürün olabilir (OneToMany → Product).
 */
@Entity
@Table(name = "categories")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 100)
    private String name;

    @Column(length = 500)
    private String description;

    /**
     * Bu kategoriye ait ürünler.
     * mappedBy: Product entity'sindeki "category" alanına referans verir.
     * CascadeType.ALL: Kategori ile birlikte ürünler de yönetilir.
     * orphanRemoval: Kategoriden çıkarılan ürünler silinir.
     */
    @OneToMany(mappedBy = "category", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Product> products = new ArrayList<>();
}
