package com.example.Backend.service;

import com.example.Backend.config.JwtUtil;
import com.example.Backend.dto.request.LoginRequest;
import com.example.Backend.dto.request.RegisterRequest;
import com.example.Backend.dto.response.LoginResponse;
import com.example.Backend.entity.Admin;
import com.example.Backend.entity.User;
import com.example.Backend.enums.AdminRole;
import com.example.Backend.enums.Role;
import com.example.Backend.repository.AdminRepository;
import com.example.Backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AdminRepository adminRepo;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepo;

    public LoginResponse loginUser(LoginRequest request) {

        User user = userRepo.findByEmail(request.email())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(request.password(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        String token = jwtUtil.generateToken(
                user.getEmail(),
                user.getRole().name()
        );

        return new LoginResponse(
                user.getId(),
                user.getEmail(),
                token
        );
    }


    public LoginResponse login(LoginRequest request) {

        Admin admin = adminRepo.findByEmail(request.email())
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        // 🔐 Check password
        if (!passwordEncoder.matches(request.password(), admin.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        // 🔑 Generate JWT token with role
        String token = jwtUtil.generateToken(
                admin.getEmail(),
                admin.getRole().name()
        );

        return new LoginResponse(
                admin.getId(),
                admin.getEmail(),
                token
        );
    }


    public void registerUser(RegisterRequest request) {

        // 📌 Check if email already exists
        if (userRepo.findByEmail(request.email()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        // 📌 Create user
        User user = new User();
        user.setName(request.name());
        user.setEmail(request.email());
        user.setPassword(passwordEncoder.encode(request.password())); // 🔐 hash password
        user.setRole(Role.USER);
        user.setActive(true);

        userRepo.save(user);
    }


    public void registerAdmin(RegisterRequest request) {

        if (adminRepo.findByEmail(request.email()).isPresent()) {
            throw new RuntimeException("Admin already exists");
        }

        Admin admin = new Admin();
        admin.setName(request.name());
        admin.setEmail(request.email());
        admin.setPassword(passwordEncoder.encode(request.password()));
        admin.setRole(AdminRole.ADMIN);
        admin.setActive(true);

        adminRepo.save(admin);
    }

    public LoginResponse loginAdmin(LoginRequest request) {

        Admin admin = adminRepo.findByEmail(request.email())
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        if (!passwordEncoder.matches(request.password(), admin.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        String token = jwtUtil.generateToken(
                admin.getEmail(),
                admin.getRole().name()
        );

        return new LoginResponse(
                admin.getId(),
                admin.getEmail(),
                token
        );
    }


}
