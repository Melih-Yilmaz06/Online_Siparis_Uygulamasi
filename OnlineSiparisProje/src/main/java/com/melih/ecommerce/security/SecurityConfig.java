package com.melih.ecommerce.security;

import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfigurationSource;

/**
 * Spring Security yapılandırması.
 *
 * Endpoint erişim kuralları (4 seviyeli yetkilendirme):
 * ┌────────────────────────┬──────────────────────────────────┐
 * │ /api/v1/auth/** │ Herkese açık (Register, Login) │
 * │ /api/v1/public/** │ Herkese açık (Katalog listeleme) │
 * │ /api/v1/user/** │ Sadece CUSTOMER rolü │
 * │ /api/v1/admin/** │ Sadece ADMIN rolü │
 * └────────────────────────┴──────────────────────────────────┘
 *
 * Session yönetimi: STATELESS (JWT tabanlı, session tutulmaz).
 */
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;
    private final UserDetailsService userDetailsService;
    private final CorsConfigurationSource corsConfigurationSource;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                // CORS ayarlarını uygula
                .cors(cors -> cors.configurationSource(corsConfigurationSource))

                // CSRF kapalı (stateless JWT kullanıyoruz)
                .csrf(AbstractHttpConfigurer::disable)

                // Endpoint erişim kuralları
                .authorizeHttpRequests(auth -> auth
                        // ── Herkese Açık ────────────────────────────────
                        // Auth endpointleri (register, login)
                        .requestMatchers("/api/v1/auth/**").permitAll()

                        // Public katalog endpointleri (kategori/ürün listeleme)
                        .requestMatchers("/api/v1/public/**").permitAll()

                        // Swagger / OpenAPI
                        .requestMatchers(
                                "/swagger-ui/**",
                                "/swagger-ui.html",
                                "/api-docs/**",
                                "/v3/api-docs/**")
                        .permitAll()

                        // ── Müşteri (CUSTOMER) ─────────────────────────
                        // Sipariş oluşturma, kendi siparişlerini görme
                        .requestMatchers("/api/v1/user/**").hasRole("CUSTOMER")

                        // ── Admin ──────────────────────────────────────
                        // Tüm CRUD ve yönetim işlemleri
                        .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")

                        // ── Diğer tüm istekler → Giriş yapılmış olmalı
                        .anyRequest().authenticated())

                // Stateless session (JWT tabanlı)
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

                // Authentication provider
                .authenticationProvider(authenticationProvider())

                // JWT filtresini UsernamePasswordAuthenticationFilter'dan önce ekle
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider();
        authProvider.setUserDetailsService(userDetailsService);
        authProvider.setPasswordEncoder(passwordEncoder());
        return authProvider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
