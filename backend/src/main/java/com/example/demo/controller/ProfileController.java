
package com.example.demo.controller;

import java.io.IOException;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.example.demo.entity.Profile;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.ProfileService;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "http://localhost:5173")
public class ProfileController {

    @Autowired
    private ProfileService profileService;

    @Autowired
    private UserRepository userRepository;

    // Get authenticated user's ID
    private Long getAuthenticatedUserId(Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return user.getId();
    }

    // Get logged-in user's profile
    @GetMapping("/{userId}")
    public ResponseEntity<Profile> getProfile(
            @PathVariable Long userId,
            Authentication authentication) {

        Long authenticatedUserId =
                getAuthenticatedUserId(authentication);

        Optional<Profile> profile =
                profileService.getProfile(authenticatedUserId);

        return profile.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Save or update logged-in user's profile
    @PostMapping("/{userId}")
    public ResponseEntity<Profile> saveProfile(
            @PathVariable Long userId,
            @RequestBody Profile profile,
            Authentication authentication) {

        Long authenticatedUserId =
                getAuthenticatedUserId(authentication);

        Profile savedProfile =
                profileService.saveProfile(authenticatedUserId, profile);

        return ResponseEntity.ok(savedProfile);
    }

    // Upload profile photo
    @PostMapping("/{userId}/photo")
    public ResponseEntity<Profile> uploadPhoto(
            @PathVariable Long userId,
            @RequestParam("file") MultipartFile file,
            Authentication authentication)
            throws IOException {

        if (file.isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            return ResponseEntity.badRequest().build();
        }

        if (file.getContentType() == null
                || !file.getContentType().startsWith("image/")) {
            return ResponseEntity.badRequest().build();
        }

        Long authenticatedUserId =
                getAuthenticatedUserId(authentication);

        Profile profile =
                profileService.saveProfilePhoto(authenticatedUserId, file);

        return ResponseEntity.ok(profile);
    }

    // Upload resume
    @PostMapping("/{userId}/resume")
    public ResponseEntity<Profile> uploadResume(
            @PathVariable Long userId,
            @RequestParam("file") MultipartFile file,
            Authentication authentication)
            throws IOException {

        if (file.isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            return ResponseEntity.badRequest().build();
        }

        String fileName = file.getOriginalFilename();

        if (fileName == null
                || !(fileName.toLowerCase().endsWith(".pdf")
                || fileName.toLowerCase().endsWith(".docx"))) {
            return ResponseEntity.badRequest().build();
        }

        Long authenticatedUserId =
                getAuthenticatedUserId(authentication);

        Profile profile =
                profileService.saveResume(authenticatedUserId, file);

        return ResponseEntity.ok(profile);
    }

    // Get applicant profile details (ADMIN only)
    @GetMapping("/applicant/{userId}")
    public ResponseEntity<Profile> getApplicantProfile(
            @PathVariable Long userId,
            Authentication authentication) {

        boolean isAdmin = authentication.getAuthorities()
                .stream()
                .anyMatch(authority ->
                        authority.getAuthority().equals("ROLE_ADMIN"));

        if (!isAdmin) {
            throw new AccessDeniedException(
                    "Only admins can view applicant profiles"
            );
        }

        Optional<Profile> profile =
                profileService.getProfile(userId);

        return profile.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
