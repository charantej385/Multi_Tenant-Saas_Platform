package com.charan.saas_backend.service; // Adjust this to match your folder structure

import com.charan.saas_backend.config.JwtService; 
import com.charan.saas_backend.model.User; // Adjust to your User entity path
import com.charan.saas_backend.repository.UserRepository;
import com.charan.saas_backend.dto.LoginRequest;
import com.charan.saas_backend.dto.RegistrationRequest; // The data object for signup
import com.charan.saas_backend.dto.AuthResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthResponse register(RegistrationRequest request) {
        // 1. Generate the unique ID for the new company
        String newTenantId = UUID.randomUUID().toString();

        // 2. Create and hash the user
        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        
        // 3. Set the "First Person = Admin" data
        user.setTenantId(newTenantId); 
        user.setRole("ROLE_ADMIN");    

        userRepository.save(user);

        // 4. Generate token with both username and tenantId
        String token = jwtService.generateToken(user.getUsername(), user.getTenantId());
        
        // 5. Return structured JSON response
        return AuthResponse.builder()
                .token(token)
                .username(user.getUsername())
                .message("Registration successful. Welcome to your workspace!")
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        // 1. Find the user
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 2. Check password (using BCrypt)
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        // 3. Generate token with tenantId
        String token = jwtService.generateToken(user.getUsername(), user.getTenantId());
        
        // 4. Return structured JSON response
        return AuthResponse.builder()
                .token(token)
                .username(user.getUsername())
                .message("Login successful")
                .build();
    }
}