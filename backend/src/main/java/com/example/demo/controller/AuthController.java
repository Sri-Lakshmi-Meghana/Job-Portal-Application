
package com.example.demo.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.User;
import com.example.demo.service.UserService;
import com.example.demo.service.PasswordResetService;
import com.example.demo.service.JwtService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private PasswordResetService passwordResetService;

    @Autowired
    private JwtService jwtService;

    // Register API
    @PostMapping("/register")
    public Map<String, Object> registerUser(@RequestBody User user) {

        User savedUser = userService.registerUser(user);

        return Map.of(
            "message", "Registration successful!",
            "id", savedUser.getId(),
            "name", savedUser.getName(),
            "email", savedUser.getEmail(),
            "role", savedUser.getRole()
        );
    }

    // Login API with JWT token
    @PostMapping("/login")
    public Map<String, Object> loginUser(
            @RequestBody Map<String, String> loginData) {

        String email = loginData.get("email");
        String password = loginData.get("password");

        if (email == null || email.isBlank()
                || password == null || password.isBlank()) {
            throw new RuntimeException(
                "Email and password are required!"
            );
        }

        User user = userService.loginUser(email, password);

        String token = jwtService.generateToken(
            user.getEmail(),
            user.getRole()
        );

        return Map.of(
            "message", "Login successful!",
            "id", user.getId(),
            "name", user.getName(),
            "email", user.getEmail(),
            "role", user.getRole(),
            "token", token
        );
    }

    // Forgot Password API
    @PostMapping("/forgot-password")
    public Map<String, String> forgotPassword(
            @RequestBody Map<String, String> request) {

        String email = request.get("email");

        if (email == null || email.isBlank()) {
            throw new RuntimeException("Email is required!");
        }

        passwordResetService.sendResetLink(email);

        return Map.of(
            "message",
            "If this email is registered, a password reset link will be sent."
        );
    }

    // Reset Password API
    @PostMapping("/reset-password")
    public Map<String, String> resetPassword(
            @RequestBody Map<String, String> request) {

        String token = request.get("token");
        String newPassword = request.get("newPassword");

        if (token == null || token.isBlank()) {
            throw new RuntimeException("Reset token is required!");
        }

        if (newPassword == null || newPassword.isBlank()) {
            throw new RuntimeException("New password is required!");
        }

        passwordResetService.resetPassword(token, newPassword);

        return Map.of(
            "message",
            "Password reset successful! Please login with your new password."
        );
    }
}
