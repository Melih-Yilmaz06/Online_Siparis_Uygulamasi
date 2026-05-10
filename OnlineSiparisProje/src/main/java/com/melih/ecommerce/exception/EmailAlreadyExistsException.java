package com.melih.ecommerce.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

/**
 * Kayıt sırasında aynı email adresiyle zaten bir kullanıcı varsa fırlatılır.
 * HTTP 409 Conflict yanıtı döner.
 */
@ResponseStatus(HttpStatus.CONFLICT)
public class EmailAlreadyExistsException extends RuntimeException {

    public EmailAlreadyExistsException(String email) {
        super(String.format("Bu email adresi zaten kayıtlı: %s", email));
    }
}
