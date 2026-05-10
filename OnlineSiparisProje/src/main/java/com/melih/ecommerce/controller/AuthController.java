package com.melih.ecommerce.controller;

import com.melih.ecommerce.dto.AuthResponse;
import com.melih.ecommerce.dto.LoginRequest;
import com.melih.ecommerce.dto.RegisterRequest;
import com.melih.ecommerce.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Kimlik doğrulama (Authentication) REST API endpointleri.
 *
 * Tüm endpointler herkese açıktır (permitAll).
 * Başarılı işlem sonrası JWT token ve kullanıcı bilgisi döner.
 */
@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    /**
     * Yeni kullanıcı kaydı.
     * POST /api/v1/auth/register
     *
     * @param request Kayıt bilgileri (ad, soyad, email, şifre, adres, telefon)
     * @return JWT token ve kullanıcı bilgileri
     */
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    /**
     * Kullanıcı girişi.
     * POST /api/v1/auth/login
     *
     * @param request Giriş bilgileri (email, şifre)
     * @return JWT token ve kullanıcı bilgileri
     */
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }
}
