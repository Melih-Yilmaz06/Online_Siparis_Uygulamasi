package com.melih.ecommerce.repository;

import com.melih.ecommerce.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * User entity için veri erişim katmanı.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Email adresine göre kullanıcı arar.
     * Giriş (login) ve kayıt (register) işlemlerinde kullanılır.
     */
    Optional<User> findByEmail(String email);

    /**
     * Verilen email adresiyle kayıtlı bir kullanıcı olup olmadığını kontrol eder.
     * Kayıt sırasında mükerrer email kontrolü için kullanılır.
     */
    boolean existsByEmail(String email);
}
