package com.melih.ecommerce.repository;

import com.melih.ecommerce.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Category entity için veri erişim katmanı.
 */
@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {

    /**
     * Kategori adına göre arama. Benzersizlik kontrolü için kullanılır.
     */
    Optional<Category> findByName(String name);

    /**
     * Verilen isimde bir kategori olup olmadığını kontrol eder.
     */
    boolean existsByName(String name);
}
