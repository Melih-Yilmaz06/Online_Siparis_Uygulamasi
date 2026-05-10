package com.melih.ecommerce.exception;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * API hata yanıtlarının standart JSON formatı.
 *
 * Tüm hata durumlarında bu format kullanılarak tutarlı bir yanıt sağlanır.
 * Örnek:
 * {
 * "timestamp": "2026-04-10T14:00:00",
 * "status": 404,
 * "error": "Not Found",
 * "message": "Ürün bulunamadı: id = '99'"
 * }
 */
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ErrorResponse {

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd HH:mm:ss")
    @Builder.Default
    private LocalDateTime timestamp = LocalDateTime.now();

    private int status;

    private String error;

    private String message;
}
