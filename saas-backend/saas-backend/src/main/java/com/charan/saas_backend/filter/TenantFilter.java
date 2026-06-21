package com.charan.saas_backend.filter;

import com.charan.saas_backend.context.TenantContext;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

/**
 * DEPRECATED: This filter is disabled in production.
 * 
 * TenantContext is now exclusively set by JwtAuthenticationFilter, which extracts
 * the tenantId from the JWT token's custom claims. This ensures Zero-Trust:
 * users cannot bypass authentication or forge tenant IDs via headers.
 * 
 * This filter remains for development/testing only. Do NOT use X-Tenant-ID header
 * in production environments.
 * 
 * Active only when spring.profiles.active=dev
 */
@Component
@Profile("dev")  // Only enabled in development profile
public class TenantFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request, 
                                    HttpServletResponse response, 
                                    FilterChain filterChain) throws ServletException, IOException {

        // 1. Look for the "X-Tenant-ID" header in the request (DEVELOPMENT ONLY)
        String tenantId = request.getHeader("X-Tenant-ID");

        // 2. If it exists, put it in our "locker" (TenantContext)
        if (tenantId != null && !tenantId.isEmpty()) {
            TenantContext.setTenantId(tenantId);
        }

        try {
            // 3. Let the request continue to the Controller
            filterChain.doFilter(request, response);
        } finally {
            // 4. VERY IMPORTANT: Clear the locker when the request is done
            // This prevents data from one request leaking into the next one
            TenantContext.clear();
        }
    }
}