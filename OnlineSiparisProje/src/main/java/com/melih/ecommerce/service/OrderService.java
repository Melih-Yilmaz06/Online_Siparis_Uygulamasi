package com.melih.ecommerce.service;

import com.melih.ecommerce.dto.OrderCreateRequest;
import com.melih.ecommerce.dto.OrderResponse;
import com.melih.ecommerce.dto.OrderStatusUpdateRequest;
import com.melih.ecommerce.entity.OrderStatus;
import com.melih.ecommerce.entity.User;

import java.util.List;

/**
 * Sipariş iş mantığı servis arayüzü.
 */
public interface OrderService {

    /** Yeni sipariş oluşturur — stok kontrolü yapar, stok düşer (Müşteri). */
    OrderResponse createOrder(OrderCreateRequest request, User currentUser);

    /** Müşterinin kendi siparişlerini listeler (Müşteri). */
    List<OrderResponse> getOrdersByUser(Long userId);

    /** Tüm siparişleri tarihe göre sıralı listeler (Admin). */
    List<OrderResponse> getAllOrders();

    /** Duruma göre siparişleri filtreler (Admin). */
    List<OrderResponse> getOrdersByStatus(OrderStatus status);

    /** ID'ye göre sipariş getirir (Admin). */
    OrderResponse getOrderById(Long id);

    /** Sipariş durumunu günceller (Admin). */
    OrderResponse updateOrderStatus(Long id, OrderStatusUpdateRequest request);
}
