package com.example.Backend.repository;

import com.example.Backend.entity.FriendRequest;
import com.example.Backend.enums.FriendRequestStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FriendRequestRepository extends JpaRepository<FriendRequest, Long> {

    List<FriendRequest> findByStatus(FriendRequestStatus status);
    long countByStatus(FriendRequestStatus status);

}