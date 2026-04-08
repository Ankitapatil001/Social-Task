package com.example.Backend.service;

import com.example.Backend.dto.request.UpdateUserRequest;
import com.example.Backend.dto.response.UserResponse;
import com.example.Backend.entity.User;
import com.example.Backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepo;

    public List<UserResponse> getAllUsers() {
        return userRepo.findAll()
                .stream()
                .map(user -> new UserResponse(user))
                .toList();
    }

    public UserResponse updateUser(Long id, UpdateUserRequest req) {
        User user = userRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setName(req.name());
        user.setEmail(req.email());
        user.setProfilePic(req.profilePic());

        return new UserResponse(userRepo.save(user));
    }

    public void deleteUser(Long id) {
        userRepo.deleteById(id);
    }
}