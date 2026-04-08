package com.example.Backend.dto.request;

public record UpdateUserRequest(
        String name,
        String email,
        String profilePic
) {}