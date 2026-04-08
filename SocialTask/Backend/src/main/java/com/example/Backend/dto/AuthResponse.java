package com.example.Backend.dto;

public record AuthResponse(String token, Long id, String email) {
}