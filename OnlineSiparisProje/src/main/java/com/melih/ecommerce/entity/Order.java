package com.melih.ecommerce.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Sipariş entity sınıfı.
 *
 * Her sipariş bir kullanıcıya aittir (ManyToOne → User).
 * Sipariş durumu ve ödeme yöntemi enum ile yönetilir.
 * Sipariş kalemleri OneToMany ilişkisiyle tutulur (OrderItem).
 */
@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime orderDate = LocalDateTime.now();

    /**
     * Sipariş toplam tutarı (TL).
     */
    @Column(nullable = false)
    private Double totalAmount;

    /**
     * Sipariş durumu. Varsayılan: ALINDI.
     * Admin tarafından güncellenebilir.
     */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private OrderStatus status = OrderStatus.ALINDI;

    /**
     * Ödeme yöntemi: KAPIDA_NAKIT veya KAPIDA_POS.
     * Sipariş oluşturulurken müşteri tarafından seçilir.
     */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private PaymentMethod paymentMethod;

    /**
     * Siparişin teslim edileceği açık adres bilgisi.
     */
    @Column(nullable = false, length = 500)
    private String shippingAddress;

    /**
     * Siparişi veren kullanıcı.
     * FetchType.LAZY: Kullanıcı bilgisi sadece erişildiğinde yüklenir.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    /**
     * Sipariş kalemleri (ürünler, miktarlar, birim fiyatlar).
     * CascadeType.ALL: Sipariş ile birlikte kalemler de persist/remove edilir.
     * orphanRemoval: Siparişten çıkarılan kalemler otomatik silinir.
     */
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<OrderItem> orderItems = new ArrayList<>();
}
