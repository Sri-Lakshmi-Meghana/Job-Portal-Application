
package com.example.demo.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.UserService;

@Component
public class AdminDataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final UserService userService;

    public AdminDataInitializer(
            UserRepository userRepository,
            UserService userService) {
        this.userRepository = userRepository;
        this.userService = userService;
    }

    @Override
    public void run(String... args) {

        String email = "meghana@gmail.com";

        if (userRepository.findByEmail(email).isEmpty()) {

            User admin = new User();
            admin.setName("Meghana");
            admin.setEmail(email);
            admin.setPassword("Admin@123");

            userService.createAdmin(admin);

            System.out.println("Admin account created successfully!");
        } else {
            System.out.println("Admin account already exists!");
        }
    }
}
