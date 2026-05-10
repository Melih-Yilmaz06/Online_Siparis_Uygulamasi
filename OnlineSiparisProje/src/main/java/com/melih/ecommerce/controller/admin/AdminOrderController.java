package com.melih.ecommerce.controller.admin;

import com.melih.ecommerce.dto.OrderResponse;
import com.melih.ecommerce.dto.OrderStatusUpdateRequest;
import com.melih.ecommerce.entity.OrderStatus;
import com.melih.ecommerce.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Admin paneli — Sipariş yönetimi endpointleri.
 *
 * Sadece ADMIN rolüne sahip kullanıcılar erişebilir.
 * Siparişleri listeleme, filtreleme ve durum güncelleme.
 */
@RestController
@RequestMapping("/api/v1/admin/orders")
@RequiredArgsConstructor
public class AdminOrderController {

    private final OrderService orderService;

    /**
     * Tüm siparişleri listeler (en yeniden eskiye).
     * GET /api/v1/admin/orders
     */
    @GetMapping
    public ResponseEntity<List<OrderResponse>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    /**
     * Duruma göre siparişleri filtreler.
     * GET /api/v1/admin/orders/status/{status}
     *
     * Örnek: /api/v1/admin/orders/status/HAZIRLANIYOR
     * Geçerli değerler: ALINDI, HAZIRLANIYOR, YOLDA, TESLIM_EDILDI, IPTAL
     */
    @GetMapping("/status/{status}")
    public ResponseEntity<List<OrderResponse>> getOrdersByStatus(@PathVariable OrderStatus status) {
        return ResponseEntity.ok(orderService.getOrdersByStatus(status));
    }

    /**
     * ID'ye göre sipariş detayı getirir.
     * GET /api/v1/admin/orders/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<OrderResponse> getOrderById(@PathVariable Long id) {
        return ResponseEntity.ok(orderService.getOrderById(id));
    }

    /**
     * Sipariş durumunu günceller.
     * PATCH /api/v1/admin/orders/{id}/status
     *
     * Örnek istek:
     * { "status": "HAZIRLANIYOR" }
     */
    @PatchMapping("/{id}/status")
    public ResponseEntity<OrderResponse> updateOrderStatus(
            @PathVariable Long id,
            @Valid @RequestBody OrderStatusUpdateRequest request) {
        return ResponseEntity.ok(orderService.updateOrderStatus(id, request));
    }
}
