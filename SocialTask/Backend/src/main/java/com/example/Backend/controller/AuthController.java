package com.example.Backend.controller;

import com.example.Backend.dto.LoginRequest;
import com.example.Backend.dto.RegisterRequest;
import com.example.Backend.dto.AuthResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @PostMapping("/user/register")
    public ResponseEntity<?> registerUser(@RequestBody RegisterRequest request) {
        // TODO: Save user to your database using UserRepository
        return ResponseEntity.ok().body("{\"message\": \"User registered successfully\"}");
    }

    @PostMapping("/user/login")
    public ResponseEntity<AuthResponse> loginUser(@RequestBody LoginRequest request) {
        // TODO: Authenticate user against database and generate real JWT token
        String mockToken = "mock_jwt_token_for_" + request.email(); 
        return ResponseEntity.ok(new AuthResponse(mockToken, 1L, request.email()));
    }
    
    @PostMapping("/admin/register")
    public ResponseEntity<?> registerAdmin(@RequestBody RegisterRequest request) {
        // TODO: Save admin to your database
        return ResponseEntity.ok().body("{\"message\": \"Admin registered successfully\"}");
    }

    @PostMapping("/admin/login")
    public ResponseEntity<AuthResponse> loginAdmin(@RequestBody LoginRequest request) {
        // TODO: Authenticate admin against database and generate real JWT token
        String mockToken = "mock_admin_jwt_token_for_" + request.email();
        return ResponseEntity.ok(new AuthResponse(mockToken, 2L, request.email()));
    }
}