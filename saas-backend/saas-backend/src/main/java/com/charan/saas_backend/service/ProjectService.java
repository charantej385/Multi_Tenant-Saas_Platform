package com.charan.saas_backend.service;

import com.charan.saas_backend.context.TenantContext;
import com.charan.saas_backend.exception.ResourceNotFoundException;
import com.charan.saas_backend.model.Project;
import com.charan.saas_backend.repository.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor // Modern way to handle injection
public class ProjectService {

    private final ProjectRepository projectRepository;

    public Project createProject(String projectName) {
        Project project = new Project();
        project.setName(projectName);
        
        // 1. Securely set the Tenant ID from the Context
        project.setTenantId(TenantContext.getTenantId());
        
        // 2. Optional: Track who created this project using the Security Context
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        project.setCreatedBy(username);
        
        return projectRepository.save(project);
    }

    public List<Project> getAllProjectsForTenant() {
        // 3. Ensure users only see their own company's data
        String tenantId = TenantContext.getTenantId();
        return projectRepository.findByTenantId(tenantId);
    }

    public void deleteProject(Long id) {
        String currentTenantId = TenantContext.getTenantId();

        // 1. Fetch the project
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resource not found"));

        // 2. Security Check: Compare Tenant IDs (IDOR mitigation)
        if (!project.getTenantId().equals(currentTenantId)) {
            // Return 404 instead of 403 to mask whether resource exists or is forbidden
            throw new ResourceNotFoundException("Resource not found");
        }

        // 3. Final Delete
        projectRepository.delete(project);
    }

    public Project updateProject(Long id, Project projectDetails) {
        String currentTenantId = TenantContext.getTenantId();

        // 1. Find the project
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resource not found"));

        // 2. Security Check: Verify tenant ownership (IDOR mitigation)
        if (!project.getTenantId().equals(currentTenantId)) {
            throw new ResourceNotFoundException("Resource not found");
        }

        // 3. Update the fields
        project.setName(projectDetails.getName());
        project.setDescription(projectDetails.getDescription());

        // 4. Save the changes
        return projectRepository.save(project);
    }
}