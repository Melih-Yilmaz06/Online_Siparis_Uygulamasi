package com.melih.ecommerce.repository;

import com.melih.ecommerce.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * OrderItem entity için veri erişim katmanı.
 */
@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
}
