package com.melih.ecommerce.entity;

import jakarta.persistence.*;
import lombok.*;

/**
 * Sipariş kalemi entity sınıfı.
 *
 * Her OrderItem bir siparişe (ManyToOne → Order) ve bir ürüne (ManyToOne →
 * Product) aittir.
 * unitPrice alanı, sipariş anındaki birim fiyatı saklar.
 * Bu sayede ürün fiyatı sonradan değişse bile sipariş geçmişi bozulmaz.
 */
@Entity
@Table(name = "order_items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Sipariş edilen ürün miktarı.
     */
    @Column(nullable = false)
    private Double quantity;

    /**
     * Sipariş anındaki birim fiyat.
     */
    @Column(nullable = false)
    private Double unitPrice;

    /**
     * Bu kalemin ait olduğu sipariş.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;

    /**
     * Sipariş edilen ürün.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;
}
