package com.melih.ecommerce.controller.admin;

import com.melih.ecommerce.dto.ProductCreateRequest;
import com.melih.ecommerce.dto.ProductResponse;
import com.melih.ecommerce.dto.ProductUpdateRequest;
import com.melih.ecommerce.dto.StockPriceUpdateRequest;
import com.melih.ecommerce.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Admin paneli — Ürün yönetimi endpointleri.
 *
 * Sadece ADMIN rolüne sahip kullanıcılar erişebilir.
 * Ürün CRUD işlemleri ve hızlı stok/fiyat güncelleme.
 */
@RestController
@RequestMapping("/api/v1/admin/products")
@RequiredArgsConstructor
public class AdminProductController {

    private final ProductService productService;

    /**
     * Tüm ürünleri listeler (stokta olmayanlar dahil, Admin görünümü).
     * GET /api/v1/admin/products
     */
    @GetMapping
    public ResponseEntity<List<ProductResponse>> getAllProducts() {
        return ResponseEntity.ok(productService.getAllProducts());
    }

    /**
     * ID'ye göre ürün detayı getirir.
     * GET /api/v1/admin/products/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<ProductResponse> getProductById(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getProductById(id));
    }

    /**
     * Yeni ürün ekler.
     * POST /api/v1/admin/products
     */
    @PostMapping
    public ResponseEntity<ProductResponse> createProduct(@Valid @RequestBody ProductCreateRequest request) {
        ProductResponse created = productService.createProduct(request);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    /**
     * Ürün bilgilerini günceller (tüm alanlar).
     * PUT /api/v1/admin/products/{id}
     */
    @PutMapping("/{id}")
    public ResponseEntity<ProductResponse> updateProduct(
            @PathVariable Long id,
            @Valid @RequestBody ProductUpdateRequest request) {
        return ResponseEntity.ok(productService.updateProduct(id, request));
    }

    /**
     * Sadece stok miktarı ve/veya fiyatı hızlı günceller.
     * PATCH /api/v1/admin/products/{id}/stock-price
     *
     * Örnek istek:
     * { "stockQuantity": 50, "price": 19.99 }
     * veya sadece stok: { "stockQuantity": 50 }
     * veya sadece fiyat: { "price": 19.99 }
     */
    @PatchMapping("/{id}/stock-price")
    public ResponseEntity<ProductResponse> updateStockAndPrice(
            @PathVariable Long id,
            @Valid @RequestBody StockPriceUpdateRequest request) {
        return ResponseEntity.ok(productService.updateStockAndPrice(id, request));
    }

    /**
     * Ürün siler.
     * DELETE /api/v1/admin/products/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }
}
