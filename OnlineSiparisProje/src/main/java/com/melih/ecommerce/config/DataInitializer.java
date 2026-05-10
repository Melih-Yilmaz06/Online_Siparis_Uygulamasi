package com.melih.ecommerce.config;

import com.melih.ecommerce.entity.Role;
import com.melih.ecommerce.entity.User;
import com.melih.ecommerce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (!userRepository.existsByEmail("admin@admin.com")) {
            User admin = User.builder()
                    .firstName("Admin")
                    .lastName("Yönetici")
                    .email("admin@admin.com")
                    .password(passwordEncoder.encode("admin123"))
                    .phone("5551234567")
                    .address("Admin Gizli Merkez")
                    .role(Role.ADMIN)
                    .build();
            userRepository.save(admin);
            log.info("Admin kullanıcısı otomatik olarak veritabanına eklendi! Email: admin@admin.com, Şifre: admin123");
        }
    }
}
