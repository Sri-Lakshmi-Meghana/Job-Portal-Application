
package com.example.demo.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Optional;
import java.util.UUID;
import java.util.Locale;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.example.demo.entity.Profile;
import com.example.demo.repository.ProfileRepository;
import com.example.demo.repository.UserRepository;

@Service
public class ProfileService {

    @Autowired
    private ProfileRepository profileRepository;

    @Autowired
    private UserRepository userRepository;

    public Optional<Profile> getProfile(Long userId) {
        return profileRepository.findByUserId(userId);
    }

    public Profile saveProfile(Long userId, Profile profile) {

        var user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Profile existingProfile = profileRepository.findByUserId(userId)
                .orElse(new Profile());

        existingProfile.setUser(user);
        existingProfile.setFullName(profile.getFullName());
        existingProfile.setPhone(profile.getPhone());
        existingProfile.setLocation(profile.getLocation());
        existingProfile.setDegree(profile.getDegree());
        existingProfile.setCollege(profile.getCollege());
        existingProfile.setUniversity(profile.getUniversity());
        existingProfile.setGraduationYear(profile.getGraduationYear());
        existingProfile.setCgpa(profile.getCgpa());
        existingProfile.setSkills(profile.getSkills());

        return profileRepository.save(existingProfile);
    }

    // Upload profile photo
    public Profile saveProfilePhoto(Long userId, MultipartFile file)
            throws IOException {

        if (file.isEmpty()) {
            throw new IllegalArgumentException("Photo cannot be empty");
        }

        Profile profile = getOrCreateProfile(userId);

        String filePath = storeFile(file, "profile-photos");

        profile.setProfilePhotoPath(filePath);

        return profileRepository.save(profile);
    }

    // Upload resume
    public Profile saveResume(Long userId, MultipartFile file)
            throws IOException {

        if (file.isEmpty()) {
            throw new IllegalArgumentException("Resume cannot be empty");
        }

        String originalName = file.getOriginalFilename();

        if (originalName == null
                || !(originalName.toLowerCase(Locale.ROOT).endsWith(".pdf")
                || originalName.toLowerCase(Locale.ROOT).endsWith(".docx"))) {

            throw new IllegalArgumentException(
                    "Only PDF and DOCX resumes are allowed"
            );
        }

        Profile profile = getOrCreateProfile(userId);

        String filePath = storeFile(file, "resumes");

        profile.setResumePath(filePath);
        profile.setResumeFileName(originalName);

        return profileRepository.save(profile);
    }

    // Get resume file path for secure downloading
    public Path getResumePath(Long userId) throws IOException {

        Profile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        if (profile.getResumePath() == null
                || profile.getResumePath().isBlank()) {

            throw new RuntimeException("Resume not found");
        }

        Path uploadDirectory = Paths.get("uploads")
                .toAbsolutePath()
                .normalize();

        Path resumeDirectory = uploadDirectory
                .resolve("resumes")
                .normalize();

        Path resumePath = uploadDirectory
                .resolve(profile.getResumePath())
                .normalize();

        // Resume must be inside uploads/resumes
        if (!resumePath.startsWith(resumeDirectory)) {
            throw new SecurityException("Invalid resume path");
        }

        if (!Files.exists(resumePath)
                || !Files.isRegularFile(resumePath)) {

            throw new IOException("Resume file does not exist");
        }

        return resumePath;
    }

    // Get existing profile or create a new one
    private Profile getOrCreateProfile(Long userId) {

        var user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Profile profile = profileRepository.findByUserId(userId)
                .orElse(new Profile());

        profile.setUser(user);

        return profile;
    }

    // Store uploaded file
    private String storeFile(MultipartFile file, String folder)
            throws IOException {

        String originalName = file.getOriginalFilename();

        String extension = "";

        if (originalName != null && originalName.contains(".")) {
            extension = originalName.substring(
                    originalName.lastIndexOf(".")
            ).toLowerCase(Locale.ROOT);
        }

        String fileName = UUID.randomUUID() + extension;

        Path uploadDirectory = Paths.get("uploads", folder);

        Files.createDirectories(uploadDirectory);

        Path destination = uploadDirectory
                .resolve(fileName)
                .normalize();

        if (!destination.startsWith(uploadDirectory.toAbsolutePath().normalize())
                && !destination.startsWith(uploadDirectory.normalize())) {
            throw new SecurityException("Invalid file destination");
        }

        Files.copy(
                file.getInputStream(),
                destination,
                StandardCopyOption.REPLACE_EXISTING
        );

        return folder + "/" + fileName;
    }
}
