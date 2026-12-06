
package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    // Password reset email
    public void sendPasswordResetEmail(String toEmail, String resetLink) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(toEmail);
        message.setSubject("Job Portal - Password Reset");
        message.setText(
            "Hello,\n\n" +
            "We received a request to reset your password.\n\n" +
            "Click the link below to reset your password:\n" +
            resetLink + "\n\n" +
            "This link expires in 15 minutes.\n\n" +
            "If you did not request this, please ignore this email.\n\n" +
            "Regards,\nJob Portal Team"
        );

        mailSender.send(message);
    }

    // New job application notification for admin
    public void sendApplicationNotification(
            String adminEmail,
            String applicantName,
            String applicantEmail,
            String jobTitle,
            String company) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(adminEmail);
        message.setSubject("New Job Application - " + jobTitle);

        message.setText(
            "Hello Admin,\n\n" +
            "A new job application has been submitted.\n\n" +
            "Applicant Name: " + applicantName + "\n" +
            "Applicant Email: " + applicantEmail + "\n" +
            "Job Title: " + jobTitle + "\n" +
            "Company: " + company + "\n\n" +
            "Please log in to your Job Portal Admin Dashboard " +
            "to review the application and applicant resume.\n\n" +
            "Regards,\nJob Portal Team"
        );

        mailSender.send(message);
    }
}
