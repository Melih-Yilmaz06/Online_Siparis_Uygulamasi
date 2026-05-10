package com.melih.ecommerce.service.impl;

import com.melih.ecommerce.dto.ProductCreateRequest;
import com.melih.ecommerce.dto.ProductResponse;
import com.melih.ecommerce.dto.ProductUpdateRequest;
import com.melih.ecommerce.dto.StockPriceUpdateRequest;
import com.melih.ecommerce.entity.Category;

import com.melih.ecommerce.entity.Product;
import com.melih.ecommerce.exception.ResourceNotFoundException;
import com.melih.ecommerce.repository.CategoryRepository;
import com.melih.ecommerce.repository.ProductRepository;
import com.melih.ecommerce.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Ürün iş mantığı implementasyonu.
 *
 * Admin: Tam CRUD (stokta olmayanlar dahil listeleme).
 * Müşteri: Sadece stokta olan ürünleri görür (stockQuantity > 0).
 */
@Service
@RequiredArgsConstructor
@Transactional
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    @Override
    public ProductResponse createProduct(ProductCreateRequest request) {
        Category category = findCategoryOrThrow(request.getCategoryId());

        Product product = Product.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .stockQuantity(request.getStockQuantity())
                .unitType(request.getUnitType())
                .imageUrl(request.getImageUrl())
                .imageBase64(request.getImageBase64())
                .category(category)
                .build();

        Product savedProduct = productRepository.save(product);
        return mapToResponse(savedProduct);
    }

    @Override
    public ProductResponse updateProduct(Long id, ProductUpdateRequest request) {
        Product product = findProductOrThrow(id);

        // Sadece gönderilen (null olmayan) alanlar güncellenir
        if (request.getName() != null) {
            product.setName(request.getName());
        }
        if (request.getDescription() != null) {
            product.setDescription(request.getDescription());
        }
        if (request.getPrice() != null) {
            product.setPrice(request.getPrice());
        }
        if (request.getStockQuantity() != null) {
            product.setStockQuantity(request.getStockQuantity());
        }
        if (request.getImageUrl() != null) {
            product.setImageUrl(request.getImageUrl());
        }
        if (request.getUnitType() != null) {
            product.setUnitType(request.getUnitType());
        }
        if (request.getImageBase64() != null) {
            product.setImageBase64(request.getImageBase64());
        }
        if (request.getCategoryId() != null) {
            Category category = findCategoryOrThrow(request.getCategoryId());
            product.setCategory(category);
        }

        Product updatedProduct = productRepository.save(product);
        return mapToResponse(updatedProduct);
    }

    @Override
    public void deleteProduct(Long id) {
        Product product = findProductOrThrow(id);
        productRepository.delete(product);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponse> getAllProducts() {
        return productRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ProductResponse getProductById(Long id) {
        Product product = findProductOrThrow(id);
        return mapToResponse(product);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponse> getProductsByCategoryForCustomer(Long categoryId) {
        // Kategori varlığını kontrol et
        findCategoryOrThrow(categoryId);

        return productRepository.findByCategoryIdAndStockQuantityGreaterThan(categoryId, 0)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponse> getAllAvailableProducts() {
        return productRepository.findByStockQuantityGreaterThan(0)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ProductResponse updateStockAndPrice(Long id, StockPriceUpdateRequest request) {
        Product product = findProductOrThrow(id);

        if (request.getStockQuantity() != null) {
            product.setStockQuantity(request.getStockQuantity());
        }
        if (request.getPrice() != null) {
            product.setPrice(request.getPrice());
        }

        Product updatedProduct = productRepository.save(product);
        return mapToResponse(updatedProduct);
    }

    // ── Yardımcı Metodlar ──────────────────────────────────────────────

    private Product findProductOrThrow(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ürün", "id", id));
    }

    private Category findCategoryOrThrow(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Kategori", "id", id));
    }

    private ProductResponse mapToResponse(Product product) {
        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .stockQuantity(product.getStockQuantity())
                .unitType(product.getUnitType())
                .imageUrl(product.getImageUrl())
                .imageBase64(product.getImageBase64())
                .categoryId(product.getCategory().getId())
                .categoryName(product.getCategory().getName())
                .build();
    }
}
