package com.melih.ecommerce.service.impl;

import com.melih.ecommerce.dto.UserResponse;
import com.melih.ecommerce.entity.User;
import com.melih.ecommerce.exception.ResourceNotFoundException;
import com.melih.ecommerce.repository.UserRepository;
import com.melih.ecommerce.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Kullanıcı iş mantığı implementasyonu.
 * Auth işlemleri (register, login) ileride AuthService'te ele alınacaktır.
 */
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Override
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public UserResponse getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Kullanıcı", "id", id));
        return mapToResponse(user);
    }

    // ── Yardımcı Metodlar ──────────────────────────────────────────────

    private UserResponse mapToResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .address(user.getAddress())
                .phone(user.getPhone())
                .role(user.getRole())
                .build();
    }
}
