package com.example.Backend.dto.request;

public record LoginRequest(
        String email,
        String password
) {}