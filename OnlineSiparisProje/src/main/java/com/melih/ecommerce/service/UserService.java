package com.melih.ecommerce.service;

import com.melih.ecommerce.dto.UserResponse;

import java.util.List;

/**
 * Kullanıcı iş mantığı servis arayüzü.
 */
public interface UserService {

    /** Tüm kullanıcıları listeler (Admin). */
    List<UserResponse> getAllUsers();

    /** ID'ye göre kullanıcı getirir. */
    UserResponse getUserById(Long id);
}
