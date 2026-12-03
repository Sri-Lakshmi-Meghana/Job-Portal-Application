
package com.example.demo.service;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

import com.example.demo.entity.Application;
import com.example.demo.entity.User;
import com.example.demo.repository.ApplicationRepository;
import com.example.demo.repository.UserRepository;

import java.util.List;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private UserRepository userRepository;

    // Submit a job application
    public Application applyForJob(Application application) {
        application.setStatus("Applied");
        application.setAppliedDate(java.time.LocalDate.now());

        return applicationRepository.save(application);
    }

    // Add applicant details to an application
    private Application addApplicantDetails(Application application) {

        User user = userRepository.findById(application.getUserId())
                .orElse(null);

        if (user != null) {
            application.setApplicantName(user.getName());
            application.setApplicantEmail(user.getEmail());
        }

        return application;
    }

    // Get applications by user ID
    public List<Application> getApplicationsByUser(Long userId) {
        return applicationRepository.findByUserId(userId)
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
                .orElseThrow(() -> new RuntimeException("Application not found"));

        application.setStatus(status);

        return applicationRepository.save(application);
    }

    // Delete application
    public void deleteApplication(Long id) {
        applicationRepository.deleteById(id);
    }
}
