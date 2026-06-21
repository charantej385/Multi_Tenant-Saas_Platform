package com.charan.saas_backend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice // This tells Spring to catch exceptions across all Controllers
public class GlobalExceptionHandler {

    // 1. Handle IDOR + Missing Resources (Returns 404 to mask existence)
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<Map<String, String>> handleResourceNotFound(ResourceNotFoundException ex) {
        Map<String, String> error = new HashMap<>();
        error.put("error", "Resource not found.");
        // Note: We intentionally do NOT include the detailed message to prevent 
        // leaking information about whether a resource exists (IDOR mitigation)
        return new ResponseEntity<>(error, HttpStatus.NOT_FOUND); // 404 Not Found
    }

    // 2. Handle Duplicate Database Entries (e.g., Email or Username)
    @ExceptionHandler(org.springframework.dao.DataIntegrityViolationException.class)
    public ResponseEntity<Map<String, String>> handleDataIntegrity(Exception ex) {
        Map<String, String> error = new HashMap<>();
        error.put("error", "Conflict: This email or username is already registered.");
        return new ResponseEntity<>(error, HttpStatus.CONFLICT); // 409 Conflict
    }

    // 3. Handle Unauthorized Access
    @ExceptionHandler(org.springframework.security.core.AuthenticationException.class)
    public ResponseEntity<Map<String, String>> handleAuthException(Exception ex) {
        Map<String, String> error = new HashMap<>();
        error.put("error", "Unauthorized: Please provide a valid token.");
        return new ResponseEntity<>(error, HttpStatus.UNAUTHORIZED); // 401 Unauthorized
    }

    // 4. Handle Forbidden Access (403 - user is authenticated but lacks permission)
    @ExceptionHandler(org.springframework.security.access.AccessDeniedException.class)
    public ResponseEntity<Map<String, String>> handleAccessDenied(Exception ex) {
        Map<String, String> error = new HashMap<>();
        error.put("error", "Resource not found.");
        // Return 404 instead of 403 to mask unauthorized access (IDOR mitigation)
        return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
    }

    // 5. Handle Generic Runtime Errors (after more specific handlers)
    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, String>> handleRuntimeException(RuntimeException ex) {
        Map<String, String> error = new HashMap<>();
        error.put("error", ex.getMessage());
        return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST); // 400 Bad Request
    }
}