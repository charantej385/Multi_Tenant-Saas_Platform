import axios from 'axios';

/**
 * Centralized Axios instance with global interceptors for:
 * 1. Bearer token injection into Authorization header
 * 2. Response error handling (401/403/404)
 * 3. Automatic logout on token expiration
 */
const API = axios.create({
    baseURL: 'http://localhost:8080/api',
});

// ============================================================================
// REQUEST INTERCEPTOR: Inject JWT Bearer token into every outgoing request
// ============================================================================
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// ============================================================================
// RESPONSE INTERCEPTOR: Handle auth errors (401/403/404) gracefully
// ============================================================================
API.interceptors.response.use(
    // Success path - return response as-is
    (response) => response,
    
    // Error path - handle auth failures
    (error) => {
        if (error.response) {
            const status = error.response.status;
            
            if (status === 401) {
                // Unauthorized: Token expired or invalid
                // Clear session and redirect to login
                console.warn('Unauthorized (401): Session expired. Redirecting to login...');
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                
                // Dispatch custom event to notify AuthContext/other listeners
                window.dispatchEvent(new CustomEvent('auth-session-expired'));
                
                // Redirect to login if not already there
                if (!window.location.pathname.includes('/login')) {
                    window.location.href = '/login';
                }
            } else if (status === 403) {
                // Forbidden: User authenticated but lacks permission
                // IDOR protection: this should be masked as 404 by backend, but handle just in case
                console.warn('Forbidden (403): You do not have permission to access this resource.');
            } else if (status === 404) {
                // Not Found: Resource doesn't exist or user doesn't have access (IDOR masking)
                console.warn('Not Found (404): Resource not found or access denied.');
            }
        }
        
        // Always reject the error so callers can handle it
        return Promise.reject(error);
    }
);

export default API;
