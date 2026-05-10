package com.melih.ecommerce.service;

import com.melih.ecommerce.dto.AuthResponse;
import com.melih.ecommerce.dto.LoginRequest;
import com.melih.ecommerce.dto.RegisterRequest;

/**
 * Kimlik doğrulama (Authentication) servis arayüzü.
 */
public interface AuthService {

    /** Yeni kullanıcı kaydı oluşturur ve JWT token döner. */
    AuthResponse register(RegisterRequest request);

    /** Kullanıcı girişi yapar ve JWT token döner. */
    AuthResponse login(LoginRequest request);
}
