package com.charan.saas_backend.exception;

/**
 * Thrown when a resource is not found OR when user lacks permission to access it.
 * This unified exception masks whether a resource exists (IDOR mitigation).
 * Always returns HTTP 404 Not Found.
 */
public class ResourceNotFoundException extends RuntimeException {
    
    public ResourceNotFoundException(String message) {
        super(message);
    }

    public ResourceNotFoundException(String message, Throwable cause) {
        super(message, cause);
    }
}
