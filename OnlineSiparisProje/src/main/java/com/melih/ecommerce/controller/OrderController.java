package com.melih.ecommerce.controller;

import com.melih.ecommerce.dto.OrderCreateRequest;
import com.melih.ecommerce.dto.OrderResponse;
import com.melih.ecommerce.entity.User;
import com.melih.ecommerce.exception.ResourceNotFoundException;
import com.melih.ecommerce.repository.UserRepository;
import com.melih.ecommerce.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Müşteri (CUSTOMER) sipariş endpointleri.
 *
 * Sadece CUSTOMER rolüne sahip kullanıcılar erişebilir.
 * Sipariş oluşturma ve kendi sipariş geçmişini görüntüleme.
 * Admin sipariş yönetimi AdminOrderController'da yönetilir.
 */
@RestController
@RequestMapping("/api/v1/user/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
    private final UserRepository userRepository;

    /**
     * Yeni sipariş oluşturur.
     * Sepetteki ürünler ve ödeme yöntemi ile sipariş verilir.
     * Stok kontrolü yapılır, başarılı siparişte stok düşürülür.
     * POST /api/v1/user/orders
     */
    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(
            @Valid @RequestBody OrderCreateRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {

        User currentUser = findUserByEmail(userDetails.getUsername());
        OrderResponse created = orderService.createOrder(request, currentUser);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    /**
     * Giriş yapan müşterinin kendi siparişlerini listeler.
     * GET /api/v1/user/orders/my-orders
     */
    @GetMapping("/my-orders")
    public ResponseEntity<List<OrderResponse>> getMyOrders(
            @AuthenticationPrincipal UserDetails userDetails) {

        User currentUser = findUserByEmail(userDetails.getUsername());
        return ResponseEntity.ok(orderService.getOrdersByUser(currentUser.getId()));
    }

    // ── Yardımcı Metodlar ──────────────────────────────────────────────

    private User findUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Kullanıcı", "email", email));
    }
}
