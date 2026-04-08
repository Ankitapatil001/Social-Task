package com.example.Backend.service;

import com.example.Backend.enums.FriendRequestStatus;
import com.example.Backend.repository.FriendRequestRepository;
import com.example.Backend.repository.PostRepository;
import com.example.Backend.repository.ReportRepository;
import com.example.Backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final UserRepository userRepo;
    private final PostRepository postRepo;
    private final ReportRepository reportRepo;
    private final FriendRequestRepository friendRequestRepo;

    // 📊 Dashboard Data
    public Map<String, Object> getDashboardData() {

        Map<String, Object> data = new HashMap<>();

        // 📌 Total users
        long totalUsers = userRepo.count();

        // 📌 Active users
        long activeUsers = userRepo.countByActiveTrue();

        // 📌 Total posts
        long totalPosts = postRepo.count();

        // 📌 Total reports
        long totalReports = reportRepo.count();

        // 📌 Pending friend requests
        long pendingRequests = friendRequestRepo.countByStatus(
                FriendRequestStatus.PENDING
        );

        // 📌 Put all data
        data.put("totalUsers", totalUsers);
        data.put("activeUsers", activeUsers);
        data.put("totalPosts", totalPosts);
        data.put("totalReports", totalReports);
        data.put("pendingRequests", pendingRequests);

        return data;
    }

}