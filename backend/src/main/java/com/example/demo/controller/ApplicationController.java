
package com.example.demo.controller;

import java.util.List;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.Application;
import com.example.demo.service.ApplicationService;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:5173")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    // Submit application (USER only)
    @PostMapping
    public Application applyForJob(
            @RequestBody Application application,
            Authentication authentication) {

        return applicationService.applyForJob(
                application,
                authentication.getName()
        );
    }

    // Get applications belonging to logged-in user
    @GetMapping("/user/{userId}")
    public List<Application> getApplicationsByUser(
            @PathVariable Long userId,
            Authentication authentication) {

        return applicationService.getApplicationsByUser(
                authentication.getName()
        );
    }

    // Get all applications (ADMIN only)
    @GetMapping
    public List<Application> getAllApplications() {

        return applicationService.getAllApplications();
    }

    // Update application status (ADMIN only)
    @PutMapping("/{id}/status")
    public Application updateStatus(
            @PathVariable Long id,
            @RequestBody String status) {

        status = status.trim();

        if (status.startsWith("\"") && status.endsWith("\"")) {
            status = status.substring(1, status.length() - 1);
        }

        Set<String> allowedStatuses = Set.of(
                "Applied",
                "Shortlisted",
                "Rejected"
        );

        if (!allowedStatuses.contains(status)) {
            throw new IllegalArgumentException(
                    "Invalid status. Allowed values: Applied, Shortlisted, Rejected"
            );
        }

        return applicationService.updateStatus(id, status);
    }

    // Delete own application (USER only)
    @DeleteMapping("/{id}")
    public String deleteApplication(
            @PathVariable Long id,
            Authentication authentication) {

        applicationService.deleteApplication(
                id,
                authentication.getName()
        );

        return "Application deleted successfully!";
    }
}
