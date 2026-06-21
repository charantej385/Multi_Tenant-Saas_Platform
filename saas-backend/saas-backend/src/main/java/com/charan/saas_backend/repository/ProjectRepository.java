package com.charan.saas_backend.repository;

import com.charan.saas_backend.model.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {
    
    // This custom method will find projects belonging ONLY to a specific tenant
    List<Project> findByTenantId(String tenantId);
}