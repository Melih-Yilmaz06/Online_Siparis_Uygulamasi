package com.melih.ecommerce.repository;

import com.melih.ecommerce.entity.Order;
import com.melih.ecommerce.entity.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Order entity için veri erişim katmanı.
 */
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    /**
     * Belirli bir kullanıcının tüm siparişlerini getirir.
     * Müşterinin kendi sipariş geçmişini görüntülemesi için kullanılır.
     * Siparişler en yeniden eskiye sıralanır.
     */
    List<Order> findByUserIdOrderByOrderDateDesc(Long userId);

    /**
     * Tüm siparişleri tarihe göre sıralı getirir (Admin listeleme).
     */
    List<Order> findAllByOrderByOrderDateDesc();

    /**
     * Belirli bir duruma göre siparişleri filtreler (Admin filtre).
     */
    List<Order> findByStatusOrderByOrderDateDesc(OrderStatus status);

    /**
     * Toplam Kazanç Hesaplaması (İptal edilen siparişler hariç).
     * Not: Enum tipleri için JPA sorgusunda <> parametresi çalışır.
     */
    @org.springframework.data.jpa.repository.Query("SELECT SUM(o.totalAmount) FROM Order o WHERE o.status <> 'IPTAL'")
    Double calculateTotalRevenue();
}
