package com.example.Backend.controller;

import com.example.Backend.entity.FriendRequest;
import com.example.Backend.service.FriendshipService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin/friends")
@RequiredArgsConstructor
public class FriendshipController {

    private final FriendshipService service;

    @GetMapping("/requests")
    public List<FriendRequest> getRequests() {
        return service.getPendingRequests();
    }

    @PostMapping("/accept/{id}")
    public String acceptRequest(@PathVariable Long id) {
        service.acceptRequest(id);
        return "Accepted";
    }

    @PostMapping("/reject/{id}")
    public String rejectRequest(@PathVariable Long id) {
        service.rejectRequest(id);
        return "Rejected";
    }
}