package com.charan.saas_backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(
    name = "projects",
    uniqueConstraints = {
        @UniqueConstraint(columnNames = {"name", "tenantId"}) // This is the key!
    }
)
public class Project {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String description;

    @Column(nullable = false)
    private String tenantId; // References the company from the JWT

    private String createdBy; // References the username from the JWT[cite: 1, 2]
}