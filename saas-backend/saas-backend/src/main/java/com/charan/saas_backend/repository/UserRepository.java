package com.charan.saas_backend.repository;

import com.charan.saas_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    // Used during Login to find the user by their unique name
    Optional<User> findByUsername(String username);

    // Used to check if an email is already taken during Registration
    Optional<User> findByEmail(String email);
    
    // Useful for admin queries later to see all users in one company
    java.util.List<User> findByTenantId(String tenantId);
}