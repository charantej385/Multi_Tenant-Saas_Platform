import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';

const AuthContext = createContext();

/**
 * Decode JWT token and extract claims without validation.
 * IMPORTANT: This is for UI state only. The backend validates all tokens.
 */
const decodeToken = (token) => {
    try {
        // JWT format: header.payload.signature
        const parts = token.split('.');
        if (parts.length !== 3) return null;

        // Decode the payload (second part)
        const decoded = JSON.parse(atob(parts[1]));
        return decoded;
    } catch (error) {
        console.error('Failed to decode token:', error);
        return null;
    }
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [tenantId, setTenantId] = useState(null);
    const [loading, setLoading] = useState(true);

    /**
     * Handle session expiration or token invalidation.
     * Called either by axios interceptor (401) or manually.
     */
    const handleSessionExpired = useCallback(() => {
        console.warn('Session expired or token invalid');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        setTenantId(null);
    }, []);

    useEffect(() => {
        // Initialize user session from stored token on app load
        const token = localStorage.getItem('token');
        if (token) {
            const decoded = decodeToken(token);
            if (decoded) {
                // Extract custom claims from JWT
                const extractedTenantId = decoded.tenantId;
                const username = decoded.sub; // 'sub' is the standard JWT claim for subject (username)

                setUser({ 
                    loggedIn: true,
                    username: username,
                });
                setTenantId(extractedTenantId);
            } else {
                // Token is malformed or expired - clear it
                handleSessionExpired();
            }
        }
        setLoading(false);
    }, [handleSessionExpired]);

    // Listen for session expiration events from axios interceptor
    useEffect(() => {
        window.addEventListener('auth-session-expired', handleSessionExpired);
        return () => {
            window.removeEventListener('auth-session-expired', handleSessionExpired);
        };
    }, [handleSessionExpired]);

    /**
     * Login: Store token and extract user info from JWT payload
     */
    const login = (authResponse) => {
        // authResponse is now an object with { token, username, message }
        const token = authResponse.token || authResponse;
        
        localStorage.setItem('token', token);

        const decoded = decodeToken(token);
        if (decoded) {
            const extractedTenantId = decoded.tenantId;
            const username = decoded.sub;

            setUser({
                loggedIn: true,
                username: username,
            });
            setTenantId(extractedTenantId);
        }
    };

    /**
     * Logout: Clear session state and stored tokens
     */
    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        setTenantId(null);
    };

    const value = {
        user,
        tenantId,
        login,
        logout,
        loading,
        isAuthenticated: !!user?.loggedIn,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

/**
 * Hook to use authentication context
 */
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};
