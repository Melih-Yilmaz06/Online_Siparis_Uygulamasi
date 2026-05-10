package com.melih.ecommerce.service;

import com.melih.ecommerce.dto.CategoryRequest;
import com.melih.ecommerce.dto.CategoryResponse;

import java.util.List;

/**
 * Kategori iş mantığı servis arayüzü.
 */
public interface CategoryService {

    /** Yeni kategori oluşturur (Admin). */
    CategoryResponse createCategory(CategoryRequest request);

    /** Kategori bilgilerini günceller (Admin). */
    CategoryResponse updateCategory(Long id, CategoryRequest request);

    /** Kategori siler (Admin). */
    void deleteCategory(Long id);

    /** Tüm kategorileri listeler (Public). */
    List<CategoryResponse> getAllCategories();

    /** ID'ye göre kategori getirir (Public). */
    CategoryResponse getCategoryById(Long id);
}
