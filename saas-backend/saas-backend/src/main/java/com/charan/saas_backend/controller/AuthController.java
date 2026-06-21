package com.charan.saas_backend.controller;

import com.charan.saas_backend.dto.AuthRequest;
import com.charan.saas_backend.dto.LoginRequest;
import com.charan.saas_backend.dto.RegistrationRequest;
import com.charan.saas_backend.dto.AuthResponse;
import com.charan.saas_backend.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor // Simplifies the constructor for you
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public AuthResponse register(@RequestBody RegistrationRequest request) {
        // Fully delegated to service layer - returns structured AuthResponse with token
        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request) {
        // Fully delegated to service layer - returns structured AuthResponse with token
        return authService.login(request);
    }
}