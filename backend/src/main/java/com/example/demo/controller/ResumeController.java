
package com.example.demo.controller;

import java.io.IOException;
import java.nio.file.Path;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.ProfileService;

@RestController
@RequestMapping("/api/resumes")
@CrossOrigin(origins = "http://localhost:5173")
public class ResumeController {

    @Autowired
    private ProfileService profileService;

    @Autowired
    private UserRepository userRepository;

    // Secure resume download
    @GetMapping("/{userId}")
    public ResponseEntity<Resource> downloadResume(
            @PathVariable Long userId,
            Authentication authentication) throws IOException {

        User loggedInUser = userRepository.findByEmail(
                authentication.getName()
        ).orElseThrow(() -> new RuntimeException("User not found"));

        // Only the resume owner or an admin can download
        if (!loggedInUser.getId().equals(userId)
                && !"ADMIN".equals(loggedInUser.getRole())) {
            throw new AccessDeniedException(
                    "You cannot access another user's resume"
            );
        }

        Path resumePath = profileService.getResumePath(userId);

        Resource resource = new UrlResource(resumePath.toUri());

        String fileName = resumePath.getFileName().toString();

        String contentType = fileName.toLowerCase().endsWith(".pdf")
                ? "application/pdf"
                : "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + fileName + "\""
                )
                .body(resource);
    }
}
