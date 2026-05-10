package com.melih.ecommerce.service.impl;

import com.melih.ecommerce.dto.AuthResponse;
import com.melih.ecommerce.dto.LoginRequest;
import com.melih.ecommerce.dto.RegisterRequest;
import com.melih.ecommerce.entity.Role;
import com.melih.ecommerce.entity.User;
import com.melih.ecommerce.exception.EmailAlreadyExistsException;
import com.melih.ecommerce.repository.UserRepository;
import com.melih.ecommerce.security.JwtUtil;
import com.melih.ecommerce.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

/**
 * Kimlik doğrulama servis implementasyonu.
 *
 * Register akışı:
 * 1. Email mükerrerlik kontrolü.
 * 2. Şifre BCrypt ile hashlenir.
 * 3. Kullanıcı CUSTOMER rolüyle kaydedilir.
 * 4. JWT token üretilip döner.
 *
 * Login akışı:
 * 1. AuthenticationManager ile doğrulama.
 * 2. JWT token üretilip döner.
 */
@Service
@RequiredArgsConstructor
@Transactional
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;

    @Override
    public AuthResponse register(RegisterRequest request) {
        // Email mükerrerlik kontrolü
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyExistsException(request.getEmail());
        }

        // Kullanıcıyı oluştur ve kaydet
        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .address(request.getAddress())
                .phone(request.getPhone())
                .role(Role.CUSTOMER)
                .build();

        User savedUser = userRepository.save(user);

        // JWT token üret
        String token = generateTokenForUser(savedUser);

        return buildAuthResponse(savedUser, token);
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        // Spring Security ile kimlik doğrulama
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()));

        // Kullanıcıyı bul ve token üret
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(); // AuthenticationManager zaten doğruladı

        String token = generateTokenForUser(user);

        return buildAuthResponse(user, token);
    }

    // ── Yardımcı Metodlar ──────────────────────────────────────────────

    private String generateTokenForUser(User user) {
        UserDetails userDetails = new org.springframework.security.core.userdetails.User(
                user.getEmail(),
                user.getPassword(),
                Collections.singletonList(
                        new SimpleGrantedAuthority("ROLE_" + user.getRole().name())));

        Map<String, Object> extraClaims = new HashMap<>();
        extraClaims.put("role", user.getRole().name());
        extraClaims.put("userId", user.getId());

        return jwtUtil.generateToken(extraClaims, userDetails);
    }

    private AuthResponse buildAuthResponse(User user, String token) {
        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .role(user.getRole())
                .build();
    }
}
