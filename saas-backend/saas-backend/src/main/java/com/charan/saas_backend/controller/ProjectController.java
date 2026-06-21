package com.charan.saas_backend.controller;

import com.charan.saas_backend.context.TenantContext;
import com.charan.saas_backend.model.Project;
import com.charan.saas_backend.service.ProjectService;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor // Automatically handles injection, avoiding @Autowired
public class ProjectController {

    private final ProjectService projectService;

    // 1. Endpoint to create a project using JSON body
    // URL: POST http://localhost:8080/api/projects
    // Body: { "name": "MyNewProject" }
    @PostMapping
    public Project createProject(@RequestBody Project projectRequest) {
        // We pass the project object to the service where tenantId is injected
        return projectService.createProject(projectRequest.getName());
    }

    // 2. Endpoint to get all projects for the current tenant
    // The Filter + TenantContext ensures isolation here
    @GetMapping
    public List<Project> getProjects() {
        return projectService.getAllProjectsForTenant();
    }

    @DeleteMapping("/{id}")
public ResponseEntity<String> deleteProject(@PathVariable Long id) {
    projectService.deleteProject(id);
    return ResponseEntity.ok("Project deleted successfully");
}

@PutMapping("/{id}")
public ResponseEntity<Project> updateProject(@PathVariable Long id, @RequestBody Project projectDetails) {
    Project updatedProject = projectService.updateProject(id, projectDetails);
    return ResponseEntity.ok(updatedProject);
}
}