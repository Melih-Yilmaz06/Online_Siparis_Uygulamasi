package com.melih.ecommerce.controller;

import com.melih.ecommerce.dto.CategoryResponse;
import com.melih.ecommerce.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Herkese açık (Public) Kategori endpointleri.
 *
 * Müşteriler ve ziyaretçiler için kategori listeleme ve detay görüntüleme.
 * Admin CRUD işlemleri AdminCategoryController'da yönetilir.
 */
@RestController
@RequestMapping("/api/v1/public/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService categoryService;

    /**
     * Tüm kategorileri listeler.
     * GET /api/v1/public/categories
     */
    @GetMapping
    public ResponseEntity<List<CategoryResponse>> getAllCategories() {
        return ResponseEntity.ok(categoryService.getAllCategories());
    }

    /**
     * ID'ye göre kategori detayı getirir.
     * GET /api/v1/public/categories/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<CategoryResponse> getCategoryById(@PathVariable Long id) {
        return ResponseEntity.ok(categoryService.getCategoryById(id));
    }
}
