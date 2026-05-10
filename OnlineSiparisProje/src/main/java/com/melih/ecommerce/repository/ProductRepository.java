package com.melih.ecommerce.repository;

import com.melih.ecommerce.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Product entity için veri erişim katmanı.
 */
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    /**
     * Belirli bir kategoriye ait ürünleri getirir.
     * Müşteri tarafındaki kategori bazlı listeleme için kullanılır.
     */
    List<Product> findByCategoryId(Long categoryId);

    /**
     * Belirli bir kategoriye ait ve stokta olan ürünleri getirir.
     * Müşteriye sadece satın alınabilir ürünler gösterilir.
     */
    List<Product> findByCategoryIdAndStockQuantityGreaterThan(Long categoryId, Integer minStock);

    /**
     * Stokta olan tüm ürünleri getirir (stockQuantity > minStock).
     */
    List<Product> findByStockQuantityGreaterThan(Integer minStock);
}
