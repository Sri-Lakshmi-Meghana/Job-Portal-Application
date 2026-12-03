
package com.example.demo.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.User;
import com.example.demo.service.UserService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "https://job-portal-application-production-5d235828.up.railway.app"
})
public class AuthController {

    @Autowired
    private UserService userService;

    // Register API
    @PostMapping("/register")
    public Map<String, Object> registerUser(@RequestBody User user) {

        User savedUser = userService.registerUser(user);

        return Map.of(
                "message", "Registration successful!",
                "id", savedUser.getId(),
                "name", savedUser.getName(),
                "email", savedUser.getEmail(),
                "role", savedUser.getRole());
    }

    // Login API
    @PostMapping("/login")
    public Map<String, Object> loginUser(@RequestBody Map<String, String> loginData) {

        User user = userService.loginUser(
                loginData.get("email"),
                loginData.get("password"));

        return Map.of(
                "message", "Login successful!",
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "role", user.getRole());
    }
}
