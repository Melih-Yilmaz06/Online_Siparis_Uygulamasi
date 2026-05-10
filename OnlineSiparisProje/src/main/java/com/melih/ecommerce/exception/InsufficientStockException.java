package com.melih.ecommerce.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

/**
 * Sipariş oluşturulurken ürün stoğu yetersiz olduğunda fırlatılır.
 * HTTP 400 Bad Request yanıtı döner.
 */
@ResponseStatus(HttpStatus.BAD_REQUEST)
public class InsufficientStockException extends RuntimeException {

    public InsufficientStockException(String productName, Double requestedQuantity, Double availableStock) {
        super(String.format("Yetersiz stok: '%s' ürünü için %s sipariş istendi, mevcut stok: %s",
                productName, requestedQuantity, availableStock));
    }

    public InsufficientStockException(String message) {
        super(message);
    }
}
