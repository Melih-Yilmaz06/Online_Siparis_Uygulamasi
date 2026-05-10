package com.melih.ecommerce.dto;

import com.melih.ecommerce.entity.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Kimlik doğrulama (Auth) yanıtı için DTO.
 * Başarılı login/register sonrası döner. JWT token ve kullanıcı bilgilerini
 * içerir.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuthResponse {

    private String token;
    private Long userId;
    private String firstName;
    private String lastName;
    private String email;
    private Role role;
}
