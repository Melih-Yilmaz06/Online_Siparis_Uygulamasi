package com.melih.ecommerce.service.impl;

import com.melih.ecommerce.dto.*;
import com.melih.ecommerce.entity.*;
import com.melih.ecommerce.exception.InsufficientStockException;
import com.melih.ecommerce.exception.ResourceNotFoundException;
import com.melih.ecommerce.repository.OrderRepository;
import com.melih.ecommerce.repository.ProductRepository;
import com.melih.ecommerce.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Sipariş iş mantığı implementasyonu.
 *
 * Sipariş oluşturma akışı:
 * 1. İstekteki her ürün için stok kontrolü yapılır.
 * 2. Stok yeterliyse OrderItem'lar oluşturulur (birim fiyat sipariş anında
 * sabitlenir).
 * 3. Toplam tutar hesaplanır.
 * 4. Ürün stokları düşürülür.
 * 5. Sipariş durumu ALINDI olarak kaydedilir.
 */
@Service
@RequiredArgsConstructor
@Transactional
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;

    @Override
    public OrderResponse createOrder(OrderCreateRequest request, User currentUser) {
        List<OrderItem> orderItems = new ArrayList<>();
        Double totalAmount = 0.0;

        // Her sipariş kalemi için stok kontrolü ve OrderItem oluşturma
        for (OrderItemRequest itemRequest : request.getItems()) {
            Product product = productRepository.findById(itemRequest.getProductId())
                    .orElseThrow(() -> new ResourceNotFoundException("Ürün", "id", itemRequest.getProductId()));

            // Stok kontrolü
            if (product.getStockQuantity() < itemRequest.getQuantity()) {
                throw new InsufficientStockException(
                        product.getName(),
                        itemRequest.getQuantity(),
                        product.getStockQuantity());
            }

            // Sipariş anındaki birim fiyatı sabitle
            Double unitPrice = product.getPrice();
            Double itemTotal = unitPrice * itemRequest.getQuantity();
            totalAmount += itemTotal;

            OrderItem orderItem = OrderItem.builder()
                    .product(product)
                    .quantity(itemRequest.getQuantity())
                    .unitPrice(unitPrice)
                    .build();

            orderItems.add(orderItem);

            // Stok düşür
            product.setStockQuantity(product.getStockQuantity() - itemRequest.getQuantity());
            productRepository.save(product);
        }

        // Siparişi oluştur
        Order order = Order.builder()
                .user(currentUser)
                .paymentMethod(request.getPaymentMethod())
                .shippingAddress(request.getShippingAddress())
                .totalAmount(totalAmount)
                .status(OrderStatus.ALINDI)
                .orderItems(orderItems)
                .build();

        // OrderItem'lara sipariş referansını ekle (bidirectional)
        orderItems.forEach(item -> item.setOrder(order));

        Order savedOrder = orderRepository.save(order);
        return mapToResponse(savedOrder);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getOrdersByUser(Long userId) {
        return orderRepository.findByUserIdOrderByOrderDateDesc(userId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getAllOrders() {
        return orderRepository.findAllByOrderByOrderDateDesc()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getOrdersByStatus(OrderStatus status) {
        return orderRepository.findByStatusOrderByOrderDateDesc(status)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public OrderResponse getOrderById(Long id) {
        Order order = findOrderOrThrow(id);
        return mapToResponse(order);
    }

    @Override
    public OrderResponse updateOrderStatus(Long id, OrderStatusUpdateRequest request) {
        Order order = findOrderOrThrow(id);
        order.setStatus(request.getStatus());
        Order updatedOrder = orderRepository.save(order);
        return mapToResponse(updatedOrder);
    }

    // ── Yardımcı Metodlar ──────────────────────────────────────────────

    private Order findOrderOrThrow(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sipariş", "id", id));
    }

    private OrderResponse mapToResponse(Order order) {
        List<OrderItemResponse> itemResponses = order.getOrderItems()
                .stream()
                .map(this::mapItemToResponse)
                .collect(Collectors.toList());

        return OrderResponse.builder()
                .id(order.getId())
                .orderDate(order.getOrderDate())
                .totalAmount(order.getTotalAmount())
                .status(order.getStatus())
                .paymentMethod(order.getPaymentMethod())
                .shippingAddress(order.getShippingAddress())
                .userId(order.getUser().getId())
                .userFullName(order.getUser().getFirstName() + " " + order.getUser().getLastName())
                .items(itemResponses)
                .build();
    }

    private OrderItemResponse mapItemToResponse(OrderItem item) {
        return OrderItemResponse.builder()
                .id(item.getId())
                .productId(item.getProduct().getId())
                .productName(item.getProduct().getName())
                .quantity(item.getQuantity())
                .unitPrice(item.getUnitPrice())
                .totalPrice(item.getUnitPrice() * item.getQuantity())
                .build();
    }
}
