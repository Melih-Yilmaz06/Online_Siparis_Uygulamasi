package com.melih.ecommerce.controller;

import com.melih.ecommerce.dto.ProductResponse;
import com.melih.ecommerce.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Herkese açık (Public) Ürün endpointleri.
 *
 * Müşteriler ve ziyaretçiler için stokta olan ürünleri listeleme ve detay
 * görüntüleme.
 * Admin CRUD işlemleri AdminProductController'da yönetilir.
 */
@RestController
@RequestMapping("/api/v1/public/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    /**
     * Stokta olan tüm ürünleri listeler.
     * GET /api/v1/public/products
     */
    @GetMapping
    public ResponseEntity<List<ProductResponse>> getAvailableProducts() {
        return ResponseEntity.ok(productService.getAllAvailableProducts());
    }

    /**
     * ID'ye göre ürün detayı getirir.
     * GET /api/v1/public/products/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<ProductResponse> getProductById(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getProductById(id));
    }

    /**
     * Belirli bir kategorideki stokta olan ürünleri listeler.
     * GET /api/v1/public/products/category/{categoryId}
     */
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<ProductResponse>> getProductsByCategory(@PathVariable Long categoryId) {
        return ResponseEntity.ok(productService.getProductsByCategoryForCustomer(categoryId));
    }
}
