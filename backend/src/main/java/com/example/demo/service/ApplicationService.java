
package com.example.demo.service;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.MailException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.example.demo.entity.Application;
import com.example.demo.entity.User;
import com.example.demo.entity.Job;
import com.example.demo.repository.ApplicationRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.JobRepository;

import java.time.LocalDate;
import java.util.List;

@Service
public class ApplicationService {

    private static final String ADMIN_EMAIL =
            "meghanauppuluri4@gmail.com";

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private EmailService emailService;

    // Submit application using authenticated user's details
    public Application applyForJob(
            Application application, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        Job job = jobRepository.findById(application.getJobId())
                .orElseThrow(() ->
                    new RuntimeException("Job not found"));

        // Prevent duplicate applications
        boolean alreadyApplied =
                applicationRepository.existsByUserIdAndJobId(
                        user.getId(),
                        job.getId()
                );

        if (alreadyApplied) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "You have already applied for this position."
            );
        }

        // Validate phone number
        if (application.getApplicantPhone() == null
                || application.getApplicantPhone().isBlank()) {

            throw new RuntimeException(
                    "Phone number is required!");
        }

        // Save authenticated user's details
        application.setUserId(user.getId());
        application.setJobId(job.getId());
        application.setApplicantName(user.getName());
        application.setApplicantEmail(user.getEmail());

        application.setApplicantPhone(
                application.getApplicantPhone().trim()
        );

        application.setStatus("Applied");
        application.setAppliedDate(LocalDate.now());

        // Save application
        Application savedApplication =
                applicationRepository.save(application);

        // Send notification to admin
        try {
            emailService.sendApplicationNotification(
                    ADMIN_EMAIL,
                    user.getName(),
                    user.getEmail(),
                    job.getTitle(),
                    job.getCompany()
            );
        } catch (MailException e) {
            System.err.println(
                    "Admin notification email failed: "
                    + e.getMessage()
            );
        }

        return savedApplication;
    }

    // Add applicant details for older applications
    private Application addApplicantDetails(
            Application application) {

        User user = userRepository.findById(application.getUserId())
                .orElse(null);

        if (user != null) {
            if (application.getApplicantName() == null) {
                application.setApplicantName(user.getName());
            }

            if (application.getApplicantEmail() == null) {
                application.setApplicantEmail(user.getEmail());
            }
        }

        return application;
    }

    // Get applications belonging to authenticated user
    public List<Application> getApplicationsByUser(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        return applicationRepository.findByUserId(user.getId())
                .stream()
                .map(this::addApplicantDetails)
                .toList();
    }

    // Get all applications
    public List<Application> getAllApplications() {

        return applicationRepository.findAll()
                .stream()
                .map(this::addApplicantDetails)
                .toList();
    }

    // Update application status
    public Application updateStatus(Long id, String status) {

        Application application = applicationRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Application not found"));

        application.setStatus(status);

        return applicationRepository.save(application);
    }

    // Delete only the authenticated user's own application
    public void deleteApplication(Long id, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        Application application = applicationRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Application not found"));

        if (!application.getUserId().equals(user.getId())) {
            throw new AccessDeniedException(
                    "You cannot delete another user's application");
        }

        applicationRepository.delete(application);
    }
}
