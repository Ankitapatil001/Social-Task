package com.example.Backend.dto.response;


import com.example.Backend.entity.User;

public record UserResponse(
        Long id,
        String name,
        String email,
        String profilePic
) {
    public UserResponse(User user) {
        this(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getProfilePic()
        );
    }
}