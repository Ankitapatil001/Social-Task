package com.example.Backend.dto.response;

public record LoginResponse(
        Long id,
        String email,
        String token
) {}