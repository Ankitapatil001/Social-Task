package com.example.Backend.service;

import com.example.Backend.entity.FriendRequest;
import com.example.Backend.entity.Friendship;
import com.example.Backend.entity.User;
import com.example.Backend.enums.FriendRequestStatus;
import com.example.Backend.repository.FriendRequestRepository;
import com.example.Backend.repository.FriendshipRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FriendshipService {

    private final FriendRequestRepository requestRepo;
    private final FriendshipRepository friendshipRepo;

    // 📌 Get pending requests
    public List<FriendRequest> getPendingRequests() {
        return requestRepo.findByStatus(FriendRequestStatus.PENDING);
    }

    // 📌 Accept request
    public void acceptRequest(Long requestId) {

        FriendRequest request = requestRepo.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        request.setStatus(FriendRequestStatus.ACCEPTED);
        requestRepo.save(request);

        // ✅ SORT USERS TO AVOID DUPLICATE FRIENDSHIPS
        User u1 = request.getSender();
        User u2 = request.getReceiver();

        Friendship friendship = new Friendship();

        if (u1.getId() < u2.getId()) {
            friendship.setUser1(u1);
            friendship.setUser2(u2);
        } else {
            friendship.setUser1(u2);
            friendship.setUser2(u1);
        }

        if (friendshipRepo.existsByUser1AndUser2(u1, u2)) {
            throw new RuntimeException("Friendship already exists");
        }

        friendshipRepo.save(friendship);
    }
    // 📌 Reject request
    public void rejectRequest(Long requestId) {

        FriendRequest request = requestRepo.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        request.setStatus(FriendRequestStatus.REJECTED);
        requestRepo.save(request);
    }
}