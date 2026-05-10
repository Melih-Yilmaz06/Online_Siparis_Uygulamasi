package com.melih.ecommerce.service;

import com.melih.ecommerce.dto.ProductCreateRequest;
import com.melih.ecommerce.dto.ProductResponse;
import com.melih.ecommerce.dto.ProductUpdateRequest;
import com.melih.ecommerce.dto.StockPriceUpdateRequest;

import java.util.List;

/**
 * Ürün iş mantığı servis arayüzü.
 */
public interface ProductService {

    /** Yeni ürün ekler (Admin). */
    ProductResponse createProduct(ProductCreateRequest request);

    /** Ürün bilgilerini günceller — stok ve fiyat dahil (Admin). */
    ProductResponse updateProduct(Long id, ProductUpdateRequest request);

    /** Ürün siler (Admin). */
    void deleteProduct(Long id);

    /** Tüm ürünleri listeler — admin için stokta olmayanlar dahil (Admin). */
    List<ProductResponse> getAllProducts();

    /** ID'ye göre ürün getirir (Public). */
    ProductResponse getProductById(Long id);

    /** Kategoriye göre stokta olan ürünleri listeler (Public/Müşteri). */
    List<ProductResponse> getProductsByCategoryForCustomer(Long categoryId);

    /** Stokta olan tüm ürünleri listeler (Public/Müşteri). */
    List<ProductResponse> getAllAvailableProducts();

    /** Sadece stok miktarı ve/veya fiyatı hızlı günceller (Admin). */
    ProductResponse updateStockAndPrice(Long id, StockPriceUpdateRequest request);
}
